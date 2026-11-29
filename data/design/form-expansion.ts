import { Example as FloatingLabelInputExample } from "@/components/designs/forms/fields/floating-label-input";
import { Example as IconInputExample } from "@/components/designs/forms/fields/icon-input";
import { Example as NumberInputExample } from "@/components/designs/forms/fields/number-input";
import { Example as PhoneInputExample } from "@/components/designs/forms/fields/phone-input";
import { Example as PostalCodeInputExample } from "@/components/designs/forms/fields/postal-code-input";
import { Example as TextareaExample } from "@/components/designs/forms/fields/textarea";
import { Example as AutoResizeTextareaExample } from "@/components/designs/forms/fields/auto-resize-textarea";
import { Example as CharacterLimitInputExample } from "@/components/designs/forms/fields/character-limit-input";
import { Example as DateInputExample } from "@/components/designs/forms/fields/date-input";
import { Example as TimeInputExample } from "@/components/designs/forms/fields/time-input";
import { Example as MaskedInputExample } from "@/components/designs/forms/fields/masked-input";
import { Example as CurrencyInputExample } from "@/components/designs/forms/fields/currency-input";
import { Example as ColorInputExample } from "@/components/designs/forms/fields/color-input";
import { Example as DateRangeInputExample } from "@/components/designs/forms/fields/date-range-input";
import { Example as TagInputExample } from "@/components/designs/forms/fields/tag-input";
import { Example as RadioGroupExample } from "@/components/designs/forms/selections/radio-group";
import { Example as CardRadioGroupExample } from "@/components/designs/forms/selections/card-radio-group";
import { Example as CardCheckboxGroupExample } from "@/components/designs/forms/selections/card-checkbox-group";
import { Example as SelectInputExample } from "@/components/designs/forms/selections/select-input";
import { Example as SearchableSelectExample } from "@/components/designs/forms/selections/searchable-select";
import { Example as SegmentedControlExample } from "@/components/designs/forms/selections/segmented-control";
import { Example as ComboboxExample } from "@/components/designs/forms/selections/combobox";
import { Example as RangeSliderExample } from "@/components/designs/forms/selections/range-slider";
import { Example as DualRangeSliderExample } from "@/components/designs/forms/selections/dual-range-slider";
import { Example as RatingInputExample } from "@/components/designs/forms/selections/rating-input";
import { Example as TreeSelectExample } from "@/components/designs/forms/selections/tree-select";
import { Example as FileUploadExample } from "@/components/designs/forms/uploads/file-upload";
import { Example as DropzoneUploadExample } from "@/components/designs/forms/uploads/dropzone-upload";
import { Example as ImageUploadExample } from "@/components/designs/forms/uploads/image-upload";
import { Example as FileUploadProgressExample } from "@/components/designs/forms/uploads/file-upload-progress";
import { Example as ImageCropUploadExample } from "@/components/designs/forms/uploads/image-crop-upload";
import { Example as InlineFormExample } from "@/components/designs/forms/structures/inline-form";
import { Example as HorizontalFormExample } from "@/components/designs/forms/structures/horizontal-form";
import { Example as TwoColumnFormExample } from "@/components/designs/forms/structures/two-column-form";
import { Example as MultiStepFormExample } from "@/components/designs/forms/structures/multi-step-form";
import { Example as WizardFormExample } from "@/components/designs/forms/structures/wizard-form";
import { Example as ConditionalFormExample } from "@/components/designs/forms/structures/conditional-form";
import { Example as DynamicFieldFormExample } from "@/components/designs/forms/structures/dynamic-field-form";
import { Example as AutosaveFormExample } from "@/components/designs/forms/structures/autosave-form";
import { Example as ConfirmationFormExample } from "@/components/designs/forms/structures/confirmation-form";
import { Example as EditableFormExample } from "@/components/designs/forms/structures/editable-form";
import { Example as AccordionFormExample } from "@/components/designs/forms/structures/accordion-form";
import { Example as PasswordResetFormExample } from "@/components/designs/forms/purposes/password-reset-form";
import { Example as ChangePasswordFormExample } from "@/components/designs/forms/purposes/change-password-form";
import { Example as TwoFactorFormExample } from "@/components/designs/forms/purposes/two-factor-form";
import { Example as ProfileEditFormExample } from "@/components/designs/forms/purposes/profile-edit-form";
import { Example as AccountSettingsFormExample } from "@/components/designs/forms/purposes/account-settings-form";
import { Example as SecuritySettingsFormExample } from "@/components/designs/forms/purposes/security-settings-form";
import { Example as ShippingFormExample } from "@/components/designs/forms/purposes/shipping-form";
import { Example as CheckoutFormExample } from "@/components/designs/forms/purposes/checkout-form";
import { Example as ProductRegistrationFormExample } from "@/components/designs/forms/purposes/product-registration-form";
import { Example as JobApplicationFormExample } from "@/components/designs/forms/purposes/job-application-form";
import { Example as EstimateRequestFormExample } from "@/components/designs/forms/purposes/estimate-request-form";
import { Example as SurveyFormExample } from "@/components/designs/forms/purposes/survey-form";
import { Example as ReviewFormExample } from "@/components/designs/forms/purposes/review-form";
import { Example as InvitationFormExample } from "@/components/designs/forms/purposes/invitation-form";
import { Example as IdentityVerificationFormExample } from "@/components/designs/forms/purposes/identity-verification-form";
import { Example as EventRegistrationFormExample } from "@/components/designs/forms/purposes/event-registration-form";
import { Example as ExpenseFormExample } from "@/components/designs/forms/purposes/expense-form";
import { Example as LeaveRequestFormExample } from "@/components/designs/forms/purposes/leave-request-form";
import { Example as CompanyRegistrationFormExample } from "@/components/designs/forms/purposes/company-registration-form";
import { DesignCategory } from "@/data/categories";
import { SOURCE_URL, type Design } from "./types";
import { FloatingLabelInputThumbnail } from "@/components/designs/forms/previews/floating-label-input-preview";
import { IconInputThumbnail } from "@/components/designs/forms/previews/icon-input-preview";
import { NumberInputThumbnail } from "@/components/designs/forms/previews/number-input-preview";
import { PhoneInputThumbnail } from "@/components/designs/forms/previews/phone-input-preview";
import { PostalCodeInputThumbnail } from "@/components/designs/forms/previews/postal-code-input-preview";
import { TextareaThumbnail } from "@/components/designs/forms/previews/textarea-preview";
import { AutoResizeTextareaThumbnail } from "@/components/designs/forms/previews/auto-resize-textarea-preview";
import { CharacterLimitInputThumbnail } from "@/components/designs/forms/previews/character-limit-input-preview";
import { DateInputThumbnail } from "@/components/designs/forms/previews/date-input-preview";
import { TimeInputThumbnail } from "@/components/designs/forms/previews/time-input-preview";
import { MaskedInputThumbnail } from "@/components/designs/forms/previews/masked-input-preview";
import { CurrencyInputThumbnail } from "@/components/designs/forms/previews/currency-input-preview";
import { ColorInputThumbnail } from "@/components/designs/forms/previews/color-input-preview";
import { DateRangeInputThumbnail } from "@/components/designs/forms/previews/date-range-input-preview";
import { TagInputThumbnail } from "@/components/designs/forms/previews/tag-input-preview";
import { RadioGroupThumbnail } from "@/components/designs/forms/previews/radio-group-preview";
import { CardRadioGroupThumbnail } from "@/components/designs/forms/previews/card-radio-group-preview";
import { CardCheckboxGroupThumbnail } from "@/components/designs/forms/previews/card-checkbox-group-preview";
import { SelectInputThumbnail } from "@/components/designs/forms/previews/select-input-preview";
import { SearchableSelectThumbnail } from "@/components/designs/forms/previews/searchable-select-preview";
import { SegmentedControlThumbnail } from "@/components/designs/forms/previews/segmented-control-preview";
import { ComboboxThumbnail } from "@/components/designs/forms/previews/combobox-preview";
import { RangeSliderThumbnail } from "@/components/designs/forms/previews/range-slider-preview";
import { DualRangeSliderThumbnail } from "@/components/designs/forms/previews/dual-range-slider-preview";
import { RatingInputThumbnail } from "@/components/designs/forms/previews/rating-input-preview";
import { TreeSelectThumbnail } from "@/components/designs/forms/previews/tree-select-preview";
import { FileUploadThumbnail } from "@/components/designs/forms/previews/file-upload-preview";
import { DropzoneUploadThumbnail } from "@/components/designs/forms/previews/dropzone-upload-preview";
import { ImageUploadThumbnail } from "@/components/designs/forms/previews/image-upload-preview";
import { FileUploadProgressThumbnail } from "@/components/designs/forms/previews/file-upload-progress-preview";
import { ImageCropUploadThumbnail } from "@/components/designs/forms/previews/image-crop-upload-preview";
import { InlineFormThumbnail } from "@/components/designs/forms/previews/inline-form-preview";
import { HorizontalFormThumbnail } from "@/components/designs/forms/previews/horizontal-form-preview";
import { TwoColumnFormThumbnail } from "@/components/designs/forms/previews/two-column-form-preview";
import { MultiStepFormThumbnail } from "@/components/designs/forms/previews/multi-step-form-preview";
import { WizardFormThumbnail } from "@/components/designs/forms/previews/wizard-form-preview";
import { ConditionalFormThumbnail } from "@/components/designs/forms/previews/conditional-form-preview";
import { DynamicFieldFormThumbnail } from "@/components/designs/forms/previews/dynamic-field-form-preview";
import { AutosaveFormThumbnail } from "@/components/designs/forms/previews/autosave-form-preview";
import { ConfirmationFormThumbnail } from "@/components/designs/forms/previews/confirmation-form-preview";
import { EditableFormThumbnail } from "@/components/designs/forms/previews/editable-form-preview";
import { AccordionFormThumbnail } from "@/components/designs/forms/previews/accordion-form-preview";
import { PasswordResetFormThumbnail } from "@/components/designs/forms/previews/password-reset-form-preview";
import { ChangePasswordFormThumbnail } from "@/components/designs/forms/previews/change-password-form-preview";
import { TwoFactorFormThumbnail } from "@/components/designs/forms/previews/two-factor-form-preview";
import { ProfileEditFormThumbnail } from "@/components/designs/forms/previews/profile-edit-form-preview";
import { AccountSettingsFormThumbnail } from "@/components/designs/forms/previews/account-settings-form-preview";
import { SecuritySettingsFormThumbnail } from "@/components/designs/forms/previews/security-settings-form-preview";
import { ShippingFormThumbnail } from "@/components/designs/forms/previews/shipping-form-preview";
import { CheckoutFormThumbnail } from "@/components/designs/forms/previews/checkout-form-preview";
import { ProductRegistrationFormThumbnail } from "@/components/designs/forms/previews/product-registration-form-preview";
import { JobApplicationFormThumbnail } from "@/components/designs/forms/previews/job-application-form-preview";
import { EstimateRequestFormThumbnail } from "@/components/designs/forms/previews/estimate-request-form-preview";
import { SurveyFormThumbnail } from "@/components/designs/forms/previews/survey-form-preview";
import { ReviewFormThumbnail } from "@/components/designs/forms/previews/review-form-preview";
import { InvitationFormThumbnail } from "@/components/designs/forms/previews/invitation-form-preview";
import { IdentityVerificationFormThumbnail } from "@/components/designs/forms/previews/identity-verification-form-preview";
import { EventRegistrationFormThumbnail } from "@/components/designs/forms/previews/event-registration-form-preview";
import { ExpenseFormThumbnail } from "@/components/designs/forms/previews/expense-form-preview";
import { LeaveRequestFormThumbnail } from "@/components/designs/forms/previews/leave-request-form-preview";
import { CompanyRegistrationFormThumbnail } from "@/components/designs/forms/previews/company-registration-form-preview";

export const expandedFormDesigns: Design[] = [
  {
    id: "floating-label-input",
    category: DesignCategory.form,
    name: "フローティングラベル入力",
    githubUrl: `${SOURCE_URL}/forms/fields/floating-label-input.tsx`,
    preview: FloatingLabelInputExample,
    thumbnail: FloatingLabelInputThumbnail,
    fullWidth: false,
  },
  {
    id: "icon-input",
    category: DesignCategory.form,
    name: "アイコン付き入力",
    githubUrl: `${SOURCE_URL}/forms/fields/icon-input.tsx`,
    preview: IconInputExample,
    thumbnail: IconInputThumbnail,
    fullWidth: false,
  },
  {
    id: "number-input",
    category: DesignCategory.form,
    name: "数値入力",
    githubUrl: `${SOURCE_URL}/forms/fields/number-input.tsx`,
    preview: NumberInputExample,
    thumbnail: NumberInputThumbnail,
    fullWidth: false,
  },
  {
    id: "phone-input",
    category: DesignCategory.form,
    name: "電話番号入力",
    githubUrl: `${SOURCE_URL}/forms/fields/phone-input.tsx`,
    preview: PhoneInputExample,
    thumbnail: PhoneInputThumbnail,
    fullWidth: false,
  },
  {
    id: "postal-code-input",
    category: DesignCategory.form,
    name: "郵便番号入力",
    githubUrl: `${SOURCE_URL}/forms/fields/postal-code-input.tsx`,
    preview: PostalCodeInputExample,
    thumbnail: PostalCodeInputThumbnail,
    fullWidth: false,
  },
  {
    id: "textarea",
    category: DesignCategory.form,
    name: "複数行入力",
    githubUrl: `${SOURCE_URL}/forms/fields/textarea.tsx`,
    preview: TextareaExample,
    thumbnail: TextareaThumbnail,
    fullWidth: false,
  },
  {
    id: "auto-resize-textarea",
    category: DesignCategory.form,
    name: "自動伸縮テキストエリア",
    githubUrl: `${SOURCE_URL}/forms/fields/auto-resize-textarea.tsx`,
    preview: AutoResizeTextareaExample,
    thumbnail: AutoResizeTextareaThumbnail,
    fullWidth: false,
  },
  {
    id: "character-limit-input",
    category: DesignCategory.form,
    name: "文字数制限付き入力",
    githubUrl: `${SOURCE_URL}/forms/fields/character-limit-input.tsx`,
    preview: CharacterLimitInputExample,
    thumbnail: CharacterLimitInputThumbnail,
    fullWidth: false,
  },
  {
    id: "date-input",
    category: DesignCategory.form,
    name: "日付入力",
    githubUrl: `${SOURCE_URL}/forms/fields/date-input.tsx`,
    preview: DateInputExample,
    thumbnail: DateInputThumbnail,
    fullWidth: false,
  },
  {
    id: "time-input",
    category: DesignCategory.form,
    name: "時刻入力",
    githubUrl: `${SOURCE_URL}/forms/fields/time-input.tsx`,
    preview: TimeInputExample,
    thumbnail: TimeInputThumbnail,
    fullWidth: false,
  },
  {
    id: "masked-input",
    category: DesignCategory.form,
    name: "形式を整える入力",
    githubUrl: `${SOURCE_URL}/forms/fields/masked-input.tsx`,
    preview: MaskedInputExample,
    thumbnail: MaskedInputThumbnail,
    fullWidth: false,
  },
  {
    id: "currency-input",
    category: DesignCategory.form,
    name: "金額入力",
    githubUrl: `${SOURCE_URL}/forms/fields/currency-input.tsx`,
    preview: CurrencyInputExample,
    thumbnail: CurrencyInputThumbnail,
    fullWidth: false,
  },
  {
    id: "color-input",
    category: DesignCategory.form,
    name: "色の選択",
    githubUrl: `${SOURCE_URL}/forms/fields/color-input.tsx`,
    preview: ColorInputExample,
    thumbnail: ColorInputThumbnail,
    fullWidth: false,
  },
  {
    id: "date-range-input",
    category: DesignCategory.form,
    name: "日付範囲入力",
    githubUrl: `${SOURCE_URL}/forms/fields/date-range-input.tsx`,
    preview: DateRangeInputExample,
    thumbnail: DateRangeInputThumbnail,
    fullWidth: false,
  },
  {
    id: "tag-input",
    category: DesignCategory.form,
    name: "タグ入力",
    githubUrl: `${SOURCE_URL}/forms/fields/tag-input.tsx`,
    preview: TagInputExample,
    thumbnail: TagInputThumbnail,
    fullWidth: false,
  },
  {
    id: "radio-group",
    category: DesignCategory.form,
    name: "ラジオボタン",
    githubUrl: `${SOURCE_URL}/forms/selections/radio-group.tsx`,
    preview: RadioGroupExample,
    thumbnail: RadioGroupThumbnail,
    fullWidth: false,
  },
  {
    id: "card-radio-group",
    category: DesignCategory.form,
    name: "カード型の単一選択",
    githubUrl: `${SOURCE_URL}/forms/selections/card-radio-group.tsx`,
    preview: CardRadioGroupExample,
    thumbnail: CardRadioGroupThumbnail,
    fullWidth: false,
  },
  {
    id: "card-checkbox-group",
    category: DesignCategory.form,
    name: "カード型の複数選択",
    githubUrl: `${SOURCE_URL}/forms/selections/card-checkbox-group.tsx`,
    preview: CardCheckboxGroupExample,
    thumbnail: CardCheckboxGroupThumbnail,
    fullWidth: false,
  },
  {
    id: "select-input",
    category: DesignCategory.form,
    name: "セレクトボックス",
    githubUrl: `${SOURCE_URL}/forms/selections/select-input.tsx`,
    preview: SelectInputExample,
    thumbnail: SelectInputThumbnail,
    fullWidth: false,
  },
  {
    id: "searchable-select",
    category: DesignCategory.form,
    name: "検索付きセレクト",
    githubUrl: `${SOURCE_URL}/forms/selections/searchable-select.tsx`,
    preview: SearchableSelectExample,
    thumbnail: SearchableSelectThumbnail,
    fullWidth: false,
  },
  {
    id: "segmented-control",
    category: DesignCategory.form,
    name: "セグメント選択",
    githubUrl: `${SOURCE_URL}/forms/selections/segmented-control.tsx`,
    preview: SegmentedControlExample,
    thumbnail: SegmentedControlThumbnail,
    fullWidth: false,
  },
  {
    id: "combobox",
    category: DesignCategory.form,
    name: "入力と選択の組み合わせ",
    githubUrl: `${SOURCE_URL}/forms/selections/combobox.tsx`,
    preview: ComboboxExample,
    thumbnail: ComboboxThumbnail,
    fullWidth: false,
  },
  {
    id: "range-slider",
    category: DesignCategory.form,
    name: "数値スライダー",
    githubUrl: `${SOURCE_URL}/forms/selections/range-slider.tsx`,
    preview: RangeSliderExample,
    thumbnail: RangeSliderThumbnail,
    fullWidth: false,
  },
  {
    id: "dual-range-slider",
    category: DesignCategory.form,
    name: "最小値・最大値の範囲選択",
    githubUrl: `${SOURCE_URL}/forms/selections/dual-range-slider.tsx`,
    preview: DualRangeSliderExample,
    thumbnail: DualRangeSliderThumbnail,
    fullWidth: false,
  },
  {
    id: "rating-input",
    category: DesignCategory.form,
    name: "星評価",
    githubUrl: `${SOURCE_URL}/forms/selections/rating-input.tsx`,
    preview: RatingInputExample,
    thumbnail: RatingInputThumbnail,
    fullWidth: false,
  },
  {
    id: "tree-select",
    category: DesignCategory.form,
    name: "階層型選択",
    githubUrl: `${SOURCE_URL}/forms/selections/tree-select.tsx`,
    preview: TreeSelectExample,
    thumbnail: TreeSelectThumbnail,
    fullWidth: false,
  },
  {
    id: "file-upload",
    category: DesignCategory.form,
    name: "ファイル選択",
    githubUrl: `${SOURCE_URL}/forms/uploads/file-upload.tsx`,
    preview: FileUploadExample,
    thumbnail: FileUploadThumbnail,
    fullWidth: false,
  },
  {
    id: "dropzone-upload",
    category: DesignCategory.form,
    name: "ドラッグ＆ドロップ",
    githubUrl: `${SOURCE_URL}/forms/uploads/dropzone-upload.tsx`,
    preview: DropzoneUploadExample,
    thumbnail: DropzoneUploadThumbnail,
    fullWidth: false,
  },
  {
    id: "image-upload",
    category: DesignCategory.form,
    name: "画像プレビュー",
    githubUrl: `${SOURCE_URL}/forms/uploads/image-upload.tsx`,
    preview: ImageUploadExample,
    thumbnail: ImageUploadThumbnail,
    fullWidth: false,
  },
  {
    id: "file-upload-progress",
    category: DesignCategory.form,
    name: "アップロード進捗",
    githubUrl: `${SOURCE_URL}/forms/uploads/file-upload-progress.tsx`,
    preview: FileUploadProgressExample,
    thumbnail: FileUploadProgressThumbnail,
    fullWidth: false,
  },
  {
    id: "image-crop-upload",
    category: DesignCategory.form,
    name: "画像トリミング",
    githubUrl: `${SOURCE_URL}/forms/uploads/image-crop-upload.tsx`,
    preview: ImageCropUploadExample,
    thumbnail: ImageCropUploadThumbnail,
    fullWidth: false,
  },
  {
    id: "inline-form",
    category: DesignCategory.form,
    name: "横並びフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/inline-form.tsx`,
    preview: InlineFormExample,
    thumbnail: InlineFormThumbnail,
    fullWidth: true,
  },
  {
    id: "horizontal-form",
    category: DesignCategory.form,
    name: "ラベル横並びフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/horizontal-form.tsx`,
    preview: HorizontalFormExample,
    thumbnail: HorizontalFormThumbnail,
    fullWidth: true,
  },
  {
    id: "two-column-form",
    category: DesignCategory.form,
    name: "2カラムフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/two-column-form.tsx`,
    preview: TwoColumnFormExample,
    thumbnail: TwoColumnFormThumbnail,
    fullWidth: true,
  },
  {
    id: "multi-step-form",
    category: DesignCategory.form,
    name: "ステップ形式フォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/multi-step-form.tsx`,
    preview: MultiStepFormExample,
    thumbnail: MultiStepFormThumbnail,
    fullWidth: true,
  },
  {
    id: "wizard-form",
    category: DesignCategory.form,
    name: "分岐する申し込みフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/wizard-form.tsx`,
    preview: WizardFormExample,
    thumbnail: WizardFormThumbnail,
    fullWidth: true,
  },
  {
    id: "conditional-form",
    category: DesignCategory.form,
    name: "条件付きフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/conditional-form.tsx`,
    preview: ConditionalFormExample,
    thumbnail: ConditionalFormThumbnail,
    fullWidth: true,
  },
  {
    id: "dynamic-field-form",
    category: DesignCategory.form,
    name: "入力欄の追加・削除",
    githubUrl: `${SOURCE_URL}/forms/structures/dynamic-field-form.tsx`,
    preview: DynamicFieldFormExample,
    thumbnail: DynamicFieldFormThumbnail,
    fullWidth: true,
  },
  {
    id: "autosave-form",
    category: DesignCategory.form,
    name: "自動保存フォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/autosave-form.tsx`,
    preview: AutosaveFormExample,
    thumbnail: AutosaveFormThumbnail,
    fullWidth: true,
  },
  {
    id: "confirmation-form",
    category: DesignCategory.form,
    name: "確認画面付きフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/confirmation-form.tsx`,
    preview: ConfirmationFormExample,
    thumbnail: ConfirmationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "editable-form",
    category: DesignCategory.form,
    name: "閲覧・編集切り替え",
    githubUrl: `${SOURCE_URL}/forms/structures/editable-form.tsx`,
    preview: EditableFormExample,
    thumbnail: EditableFormThumbnail,
    fullWidth: true,
  },
  {
    id: "accordion-form",
    category: DesignCategory.form,
    name: "折りたたみ式フォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/accordion-form.tsx`,
    preview: AccordionFormExample,
    thumbnail: AccordionFormThumbnail,
    fullWidth: true,
  },
  {
    id: "password-reset-form",
    category: DesignCategory.form,
    name: "パスワード再設定",
    githubUrl: `${SOURCE_URL}/forms/purposes/password-reset-form.tsx`,
    preview: PasswordResetFormExample,
    thumbnail: PasswordResetFormThumbnail,
    fullWidth: true,
  },
  {
    id: "change-password-form",
    category: DesignCategory.form,
    name: "パスワード変更",
    githubUrl: `${SOURCE_URL}/forms/purposes/change-password-form.tsx`,
    preview: ChangePasswordFormExample,
    thumbnail: ChangePasswordFormThumbnail,
    fullWidth: true,
  },
  {
    id: "two-factor-form",
    category: DesignCategory.form,
    name: "二要素認証",
    githubUrl: `${SOURCE_URL}/forms/purposes/two-factor-form.tsx`,
    preview: TwoFactorFormExample,
    thumbnail: TwoFactorFormThumbnail,
    fullWidth: true,
  },
  {
    id: "profile-edit-form",
    category: DesignCategory.form,
    name: "プロフィール編集",
    githubUrl: `${SOURCE_URL}/forms/purposes/profile-edit-form.tsx`,
    preview: ProfileEditFormExample,
    thumbnail: ProfileEditFormThumbnail,
    fullWidth: true,
  },
  {
    id: "account-settings-form",
    category: DesignCategory.form,
    name: "アカウント設定",
    githubUrl: `${SOURCE_URL}/forms/purposes/account-settings-form.tsx`,
    preview: AccountSettingsFormExample,
    thumbnail: AccountSettingsFormThumbnail,
    fullWidth: true,
  },
  {
    id: "security-settings-form",
    category: DesignCategory.form,
    name: "セキュリティ設定",
    githubUrl: `${SOURCE_URL}/forms/purposes/security-settings-form.tsx`,
    preview: SecuritySettingsFormExample,
    thumbnail: SecuritySettingsFormThumbnail,
    fullWidth: true,
  },
  {
    id: "shipping-form",
    category: DesignCategory.form,
    name: "配送先登録",
    githubUrl: `${SOURCE_URL}/forms/purposes/shipping-form.tsx`,
    preview: ShippingFormExample,
    thumbnail: ShippingFormThumbnail,
    fullWidth: true,
  },
  {
    id: "checkout-form",
    category: DesignCategory.form,
    name: "購入手続き",
    githubUrl: `${SOURCE_URL}/forms/purposes/checkout-form.tsx`,
    preview: CheckoutFormExample,
    thumbnail: CheckoutFormThumbnail,
    fullWidth: true,
  },
  {
    id: "product-registration-form",
    category: DesignCategory.form,
    name: "商品登録",
    githubUrl: `${SOURCE_URL}/forms/purposes/product-registration-form.tsx`,
    preview: ProductRegistrationFormExample,
    thumbnail: ProductRegistrationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "job-application-form",
    category: DesignCategory.form,
    name: "求人応募",
    githubUrl: `${SOURCE_URL}/forms/purposes/job-application-form.tsx`,
    preview: JobApplicationFormExample,
    thumbnail: JobApplicationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "estimate-request-form",
    category: DesignCategory.form,
    name: "見積もり依頼",
    githubUrl: `${SOURCE_URL}/forms/purposes/estimate-request-form.tsx`,
    preview: EstimateRequestFormExample,
    thumbnail: EstimateRequestFormThumbnail,
    fullWidth: true,
  },
  {
    id: "survey-form",
    category: DesignCategory.form,
    name: "アンケート",
    githubUrl: `${SOURCE_URL}/forms/purposes/survey-form.tsx`,
    preview: SurveyFormExample,
    thumbnail: SurveyFormThumbnail,
    fullWidth: true,
  },
  {
    id: "review-form",
    category: DesignCategory.form,
    name: "レビュー投稿",
    githubUrl: `${SOURCE_URL}/forms/purposes/review-form.tsx`,
    preview: ReviewFormExample,
    thumbnail: ReviewFormThumbnail,
    fullWidth: true,
  },
  {
    id: "invitation-form",
    category: DesignCategory.form,
    name: "メンバー招待",
    githubUrl: `${SOURCE_URL}/forms/purposes/invitation-form.tsx`,
    preview: InvitationFormExample,
    thumbnail: InvitationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "identity-verification-form",
    category: DesignCategory.form,
    name: "本人確認",
    githubUrl: `${SOURCE_URL}/forms/purposes/identity-verification-form.tsx`,
    preview: IdentityVerificationFormExample,
    thumbnail: IdentityVerificationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "event-registration-form",
    category: DesignCategory.form,
    name: "イベント参加登録",
    githubUrl: `${SOURCE_URL}/forms/purposes/event-registration-form.tsx`,
    preview: EventRegistrationFormExample,
    thumbnail: EventRegistrationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "expense-form",
    category: DesignCategory.form,
    name: "経費申請",
    githubUrl: `${SOURCE_URL}/forms/purposes/expense-form.tsx`,
    preview: ExpenseFormExample,
    thumbnail: ExpenseFormThumbnail,
    fullWidth: true,
  },
  {
    id: "leave-request-form",
    category: DesignCategory.form,
    name: "休暇申請",
    githubUrl: `${SOURCE_URL}/forms/purposes/leave-request-form.tsx`,
    preview: LeaveRequestFormExample,
    thumbnail: LeaveRequestFormThumbnail,
    fullWidth: true,
  },
  {
    id: "company-registration-form",
    category: DesignCategory.form,
    name: "法人情報登録",
    githubUrl: `${SOURCE_URL}/forms/purposes/company-registration-form.tsx`,
    preview: CompanyRegistrationFormExample,
    thumbnail: CompanyRegistrationFormThumbnail,
    fullWidth: true,
  },
];
