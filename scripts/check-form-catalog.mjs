import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const targets = {
  fields:
    "FloatingLabelInput IconInput NumberInput CurrencyInput PhoneInput PostalCodeInput Textarea AutoResizeTextarea CharacterLimitInput DateInput TimeInput DateRangeInput ColorInput TagInput MaskedInput",
  selections:
    "RadioGroup CardRadioGroup CardCheckboxGroup SelectInput MultiSelectInput SearchableSelect AutocompleteInput SegmentedControl RangeSlider DualRangeSlider RatingInput TreeSelect Combobox",
  uploads:
    "FileUpload DropzoneUpload ImageUpload AvatarUpload MultipleFileUpload FileUploadProgress ImageCropUpload AttachmentInput",
  structures:
    "InlineForm HorizontalForm TwoColumnForm GroupedForm MultiStepForm WizardForm ConditionalForm DynamicFieldForm AutosaveForm ConfirmationForm EditableForm AccordionForm",
  purposes:
    "PasswordResetForm ChangePasswordForm TwoFactorForm PasskeyRegistrationForm ProfileEditForm AccountSettingsForm SecuritySettingsForm AddressForm PaymentForm ShippingForm CheckoutForm ProductRegistrationForm JobApplicationForm DocumentRequestForm EstimateRequestForm SurveyForm ReviewForm FeedbackForm ReportForm NewsletterForm InvitationForm IdentityVerificationForm EventRegistrationForm ExpenseForm LeaveRequestForm CompanyRegistrationForm",
};
// These standalone samples were removed following the user's approved consolidation.
const consolidated = new Set(
  "AutocompleteInput MultiSelectInput AvatarUpload MultipleFileUpload AttachmentInput AddressForm PaymentForm DocumentRequestForm FeedbackForm ReportForm NewsletterForm GroupedForm PasskeyRegistrationForm".split(
    " ",
  ),
);
const slug = (name) => name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const source = readFileSync(resolve(root, "data/design/form-expansion.ts"), "utf8");
const records = [...source.matchAll(/\{\s*id: "([^"]+)"[\s\S]*?\n  \},/g)].map((match) => ({
  id: match[1],
  source: match[0],
}));
const original = readFileSync(resolve(root, "data/design/form.ts"), "utf8");
const originalIds = [...original.matchAll(/id: "([^"]+)"/g)].map((match) => match[1]);
assert.equal(originalIds.length, 28, "The original form samples must remain registered.");
assert.equal(records.length, 61, "Expected 61 retained new samples.");
assert.equal(
  new Set([...originalIds, ...records.map((r) => r.id)]).size,
  89,
  "Form IDs must be unique.",
);
let total = 0;
for (const [group, names] of Object.entries(targets)) {
  let retained = 0;
  for (const name of names.split(" ")) {
    total++;
    const id = slug(name);
    const record = records.find((r) => r.id === id);
    const previewPath = resolve(root, `components/designs/forms/previews/${id}-preview.tsx`);
    if (consolidated.has(name)) {
      assert.equal(record, undefined, `${name} must not be registered twice.`);
      assert.equal(existsSync(previewPath), false, `${name}'s unused preview must be removed.`);
      continue;
    }
    retained++;
    assert.ok(record, `${name} needs a catalog entry.`);
    assert.match(record.source, /category: (?:"form"|DesignCategory\.form)/);
    const sourcePath = record.source.match(/githubUrl: `\$\{SOURCE_URL\}\/([^`]+)`/)?.[1];
    assert.equal(
      sourcePath,
      `forms/${group}/${id}.tsx`,
      `${name}'s source link must match its implementation.`,
    );
    assert.ok(
      existsSync(resolve(root, "components/designs", sourcePath)),
      `${name}'s source must exist.`,
    );
    const preview = readFileSync(previewPath, "utf8");
    assert.match(preview, new RegExp(`export function ${name}Preview\\(`));
    assert.match(preview, new RegExp(`export function ${name}Thumbnail\\(`));
    const previewAlias = record.source.match(/preview: (\w+)/)?.[1];
    assert.ok(previewAlias, `${name} needs an included example.`);
    const exampleImports = new Map(
      [...source.matchAll(/import\s*\{\s*Example as (\w+),?\s*\}\s*from\s*"([^"]+)"/g)].map(
        (match) => [match[1], match[2]],
      ),
    );
    assert.equal(
      exampleImports.get(previewAlias),
      `@/components/designs/forms/${group}/${id}`,
      `${name}'s preview must come from its linked source.`,
    );
    assert.match(record.source, new RegExp(`thumbnail: ${name}Thumbnail`));
  }
  console.log(`${group}: ${retained}/${names.split(" ").length} standalone samples retained`);
}
assert.equal(total, 74, "Every originally requested target must be accounted for.");
console.log(
  "PASS: 74 targets accounted for; 61 new + 28 original samples; IDs, source links and previews checked.",
);
