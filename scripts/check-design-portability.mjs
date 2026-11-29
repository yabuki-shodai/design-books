import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const base = path.join(root, "components/designs");
const walk = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(path.join(directory, entry.name))
      : [path.join(directory, entry.name)],
  );
const parse = (file) =>
  ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
const implementations = walk(base).filter(
  (file) =>
    /\.tsx?$/.test(file) &&
    !file.includes("/previews/") &&
    !/\/index\.tsx?$/.test(file) &&
    !file.includes("-preview."),
);
const styles = new Map();
for (const file of implementations) {
  const source = parse(file);
  const stylesheetNames = [];
  const basename = path.basename(file).replace(/\.tsx?$/, "");
  function inspect(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) {
      const specifier = node.moduleSpecifier.text;
      if (specifier.startsWith(".") || specifier.startsWith("@/")) {
        assert.ok(
          [`./${basename}.css`, `./${basename}.module.css`].includes(specifier),
          `${path.relative(root, file)} must contain its own implementation and types: ${specifier}`,
        );
        assert.ok(
          existsSync(path.resolve(path.dirname(file), specifier)),
          `${file}: stylesheet is missing`,
        );
        stylesheetNames.push(specifier.slice(2));
      }
    }
    if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument)) {
      assert.ok(
        !/^\.|^@\//.test(node.argument.literal.text ?? ""),
        `${file}: inline type import must also be self-contained`,
      );
    }
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      assert.ok(
        !/^\/(?!\/).*\.(svg|png|jpe?g|webp|gif|avif|mp4|webm|vtt|pdf)$/.test(node.text),
        `${file}: sample assets must not require copying this site's public directory: ${node.text}`,
      );
    }
    ts.forEachChild(node, inspect);
  }
  inspect(source);
  styles.set(file, stylesheetNames.sort());
  for (const name of stylesheetNames) {
    const css = readFileSync(path.join(path.dirname(file), name), "utf8");
    assert.ok(
      !/@import\s+(?:url\()?\s*["'](?:\.|\/)/.test(css),
      `${file}: stylesheet must not import another local stylesheet`,
    );
  }
}
const sourcePrefix = "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/";
function imports(source) {
  return new Map(
    source.statements.filter(ts.isImportDeclaration).flatMap((node) =>
      node.importClause?.namedBindings && ts.isNamedImports(node.importClause.namedBindings)
        ? node.importClause.namedBindings.elements.map((binding) => [
            binding.name.text,
            {
              module: node.moduleSpecifier.text,
              exported: binding.propertyName?.text ?? binding.name.text,
            },
          ])
        : [],
    ),
  );
}
function properties(node) {
  return new Map(
    node.properties
      .filter(ts.isPropertyAssignment)
      .map((property) => [property.name.getText().replace(/^"|"$/g, ""), property.initializer]),
  );
}
function exportExists(file, name) {
  return parse(file).statements.some(
    (node) =>
      (ts.isExportDeclaration(node) &&
        node.exportClause &&
        ts.isNamedExports(node.exportClause) &&
        node.exportClause.elements.some((element) => element.name.text === name)) ||
      (node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword) &&
        node.name?.text === name),
  );
}
const ids = new Set();
const publicSources = new Set();
const publicStylesheets = new Set();
function checkEntry(id, relativeSource, preview, cssUrls) {
  assert.ok(!ids.has(id), `Duplicate design ID: ${id}`);
  ids.add(id);
  const file = path.join(base, relativeSource);
  assert.ok(!publicSources.has(file), `${id}: each design needs its own linked source file`);
  publicSources.add(file);
  for (const url of cssUrls) {
    assert.ok(!publicStylesheets.has(url), `${id}: stylesheets must not be shared between designs`);
    publicStylesheets.add(url);
  }
  assert.ok(styles.has(file), `${id}: GitHub source must be an independent implementation`);
  assert.equal(
    preview?.module,
    `@/components/designs/${relativeSource.replace(/\.tsx?$/, "")}`,
    `${id}: gallery must use the example included in the linked source`,
  );
  assert.ok(exportExists(file, preview.exported), `${id}: included example export is missing`);
  const expected = styles
    .get(file)
    .map((name) => sourcePrefix + path.posix.join(path.posix.dirname(relativeSource), name))
    .sort();
  assert.deepEqual(
    cssUrls.sort(),
    expected,
    `${id}: every required stylesheet needs a GitHub link`,
  );
}
for (const file of walk(path.join(root, "data/design")).filter((file) => file.endsWith(".ts"))) {
  const source = parse(file);
  const bindings = imports(source);
  function inspect(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const props = properties(node);
      if (props.has("id") && props.has("githubUrl")) {
        const relative = props
          .get("githubUrl")
          .getText(source)
          .match(/\$\{SOURCE_URL\}\/([^`]+)`/)?.[1];
        if (relative && !relative.includes("${")) {
          const cssUrls =
            props
              .get("cssUrls")
              ?.elements.map((element) =>
                ts.isStringLiteral(element)
                  ? element.text
                  : sourcePrefix + element.getText(source).match(/\$\{SOURCE_URL\}\/([^`]+)`/)[1],
              ) ?? [];
          checkEntry(
            props.get("id").text,
            relative,
            bindings.get(props.get("preview").getText(source)),
            cssUrls,
          );
        }
      }
    }
    ts.forEachChild(node, inspect);
  }
  inspect(source);
}
const bannerCatalog = parse(path.join(root, "data/design/banner.ts"));
const bannerImports = imports(bannerCatalog);
const maps = new Map();
for (const statement of bannerCatalog.statements.filter(ts.isVariableStatement)) {
  for (const declaration of statement.declarationList.declarations) {
    if (declaration.initializer && ts.isObjectLiteralExpression(declaration.initializer))
      maps.set(declaration.name.getText(), properties(declaration.initializer));
  }
}
const bannerSamples = parse(path.join(base, "banners/previews/banner-previews.tsx"));
function inspectBanners(node) {
  if (
    ts.isCallExpression(node) &&
    node.expression.getText() === "sample" &&
    ts.isStringLiteral(node.arguments[0])
  ) {
    const id = node.arguments[0].text;
    const alias = maps.get("copyableBannerPreviews").get(id).getText();
    const cssUrls = maps
      .get("bannerStylesheets")
      .get(id)
      .elements.map((element) => element.text);
    checkEntry(id, `banners/${node.arguments[2].text}`, bannerImports.get(alias), cssUrls);
  }
  ts.forEachChild(node, inspectBanners);
}
inspectBanners(bannerSamples);
assert.equal(ids.size, 620, "Every published design must be checked.");
console.log(
  `PASS: ${ids.size} designs; ${implementations.length} independent implementation files; local imports, sample assets, included examples and dedicated CSS links checked.`,
);
