import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve, dirname, relative } from "node:path";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const metadata = ts.transpileModule(readFileSync(resolve(root, "data/templates.ts"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { templates, templateCategories } = await import(
  `data:text/javascript,${encodeURIComponent(metadata)}`
);
const registry = readFileSync(resolve(root, "components/templates/registry.ts"), "utf8");
const catalog = readFileSync(resolve(root, "app/templates/page.tsx"), "utf8");
assert(!catalog.includes("registry"), "一覧ページはサイト本体を読み込まない");
assert(catalog.includes("@/components/commons/template-card"), "カードはcommonsから読み込む");
assert.equal(new Set(templates.map((t) => t.id)).size, templates.length, "IDの重複がない");
const folders = [];
for (const template of templates) {
  assert.match(template.id, /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/, "サイト固有IDはkebab-case");
  assert(
    templateCategories.some((c) => c.id === template.category),
    "分類が存在する",
  );
  const url = new URL(template.githubUrl);
  assert.equal(url.origin, "https://github.com");
  assert(url.pathname.startsWith("/yabuki-shodai/design-books/blob/main/components/templates/"));
  const source = resolve(root, url.pathname.split("/blob/main/")[1]);
  assert(existsSync(source), `GitHubリンクに対応する実装が存在する: ${template.id}`);
  assert.equal(dirname(source).split("/").at(-1), template.id, "サイト単位のディレクトリ");
  assert(
    registry.includes(
      relative(resolve(root, "components/templates"), source).replace(/\.tsx$/, ""),
    ),
    "読み込み処理が登録済み",
  );
  const css = resolve(dirname(source), `${template.id}.css`);
  assert(existsSync(css), "サイト専用CSSがある");
  assert(
    readFileSync(source, "utf8").includes(`./${template.id}.css`),
    "サイト本体から専用CSSを読み込む",
  );
  const cssText = readFileSync(css, "utf8");
  assert(cssText.includes(`.pt-${template.id}`), "サイト固有のCSSスコープがある");
  for (const other of templates.filter((t) => t.id !== template.id))
    assert(!cssText.includes(`.pt-${other.id}`), "他サイトのCSSを含まない");
  const image = readFileSync(resolve(root, "public", template.thumbnail.slice(1)));
  assert.equal(image.toString("ascii", 0, 4), "RIFF");
  assert.equal(image.toString("ascii", 8, 12), "WEBP");
  assert(image.byteLength < 150000, "サムネイルは150KB未満");
  folders.push(dirname(source));
}
function checkCss(folder) {
  for (const item of readdirSync(folder, { withFileTypes: true })) {
    const path = resolve(folder, item.name);
    if (item.isDirectory()) checkCss(path);
    else if (item.name.endsWith(".css"))
      assert(folders.includes(dirname(path)), "CSSをサイト以外の共通フォルダーに置かない");
  }
}
checkCss(resolve(root, "components/templates"));
const sources = JSON.parse(readFileSync(resolve(root, "public/templates/sources.json"), "utf8"));
for (const photo of sources.photos) {
  assert(existsSync(resolve(root, "public/templates", photo.file)));
  assert(photo.source && photo.photographer);
}
console.log(
  `${templates.length}サイト: ID・分類・GitHubソースパス・CSS分離・WebP・画像出典を確認しました。`,
);
