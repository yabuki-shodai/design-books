import { DesignCategory } from "@/data/categories";
import { SOURCE_URL, type Design } from "./types";
import {
  FloatingLabelInputPreview,
  FloatingLabelInputThumbnail,
} from "@/components/designs/forms/previews/floating-label-input-preview";
import {
  IconInputPreview,
  IconInputThumbnail,
} from "@/components/designs/forms/previews/icon-input-preview";
import {
  NumberInputPreview,
  NumberInputThumbnail,
} from "@/components/designs/forms/previews/number-input-preview";
import {
  PhoneInputPreview,
  PhoneInputThumbnail,
} from "@/components/designs/forms/previews/phone-input-preview";
import {
  PostalCodeInputPreview,
  PostalCodeInputThumbnail,
} from "@/components/designs/forms/previews/postal-code-input-preview";
import {
  TextareaPreview,
  TextareaThumbnail,
} from "@/components/designs/forms/previews/textarea-preview";
import {
  AutoResizeTextareaPreview,
  AutoResizeTextareaThumbnail,
} from "@/components/designs/forms/previews/auto-resize-textarea-preview";
import {
  CharacterLimitInputPreview,
  CharacterLimitInputThumbnail,
} from "@/components/designs/forms/previews/character-limit-input-preview";
import {
  DateInputPreview,
  DateInputThumbnail,
} from "@/components/designs/forms/previews/date-input-preview";
import {
  TimeInputPreview,
  TimeInputThumbnail,
} from "@/components/designs/forms/previews/time-input-preview";
import {
  MaskedInputPreview,
  MaskedInputThumbnail,
} from "@/components/designs/forms/previews/masked-input-preview";
import {
  CurrencyInputPreview,
  CurrencyInputThumbnail,
} from "@/components/designs/forms/previews/currency-input-preview";
import {
  ColorInputPreview,
  ColorInputThumbnail,
} from "@/components/designs/forms/previews/color-input-preview";
import {
  DateRangeInputPreview,
  DateRangeInputThumbnail,
} from "@/components/designs/forms/previews/date-range-input-preview";
import {
  TagInputPreview,
  TagInputThumbnail,
} from "@/components/designs/forms/previews/tag-input-preview";
import {
  RadioGroupPreview,
  RadioGroupThumbnail,
} from "@/components/designs/forms/previews/radio-group-preview";
import {
  CardRadioGroupPreview,
  CardRadioGroupThumbnail,
} from "@/components/designs/forms/previews/card-radio-group-preview";
import {
  CardCheckboxGroupPreview,
  CardCheckboxGroupThumbnail,
} from "@/components/designs/forms/previews/card-checkbox-group-preview";
import {
  SelectInputPreview,
  SelectInputThumbnail,
} from "@/components/designs/forms/previews/select-input-preview";
import {
  SearchableSelectPreview,
  SearchableSelectThumbnail,
} from "@/components/designs/forms/previews/searchable-select-preview";
import {
  SegmentedControlPreview,
  SegmentedControlThumbnail,
} from "@/components/designs/forms/previews/segmented-control-preview";
import {
  ComboboxPreview,
  ComboboxThumbnail,
} from "@/components/designs/forms/previews/combobox-preview";
import {
  RangeSliderPreview,
  RangeSliderThumbnail,
} from "@/components/designs/forms/previews/range-slider-preview";
import {
  DualRangeSliderPreview,
  DualRangeSliderThumbnail,
} from "@/components/designs/forms/previews/dual-range-slider-preview";
import {
  RatingInputPreview,
  RatingInputThumbnail,
} from "@/components/designs/forms/previews/rating-input-preview";
import {
  TreeSelectPreview,
  TreeSelectThumbnail,
} from "@/components/designs/forms/previews/tree-select-preview";
import {
  FileUploadPreview,
  FileUploadThumbnail,
} from "@/components/designs/forms/previews/file-upload-preview";
import {
  DropzoneUploadPreview,
  DropzoneUploadThumbnail,
} from "@/components/designs/forms/previews/dropzone-upload-preview";
import {
  ImageUploadPreview,
  ImageUploadThumbnail,
} from "@/components/designs/forms/previews/image-upload-preview";
import {
  FileUploadProgressPreview,
  FileUploadProgressThumbnail,
} from "@/components/designs/forms/previews/file-upload-progress-preview";
import {
  ImageCropUploadPreview,
  ImageCropUploadThumbnail,
} from "@/components/designs/forms/previews/image-crop-upload-preview";
import {
  InlineFormPreview,
  InlineFormThumbnail,
} from "@/components/designs/forms/previews/inline-form-preview";
import {
  HorizontalFormPreview,
  HorizontalFormThumbnail,
} from "@/components/designs/forms/previews/horizontal-form-preview";
import {
  TwoColumnFormPreview,
  TwoColumnFormThumbnail,
} from "@/components/designs/forms/previews/two-column-form-preview";
import {
  MultiStepFormPreview,
  MultiStepFormThumbnail,
} from "@/components/designs/forms/previews/multi-step-form-preview";
import {
  WizardFormPreview,
  WizardFormThumbnail,
} from "@/components/designs/forms/previews/wizard-form-preview";
import {
  ConditionalFormPreview,
  ConditionalFormThumbnail,
} from "@/components/designs/forms/previews/conditional-form-preview";
import {
  DynamicFieldFormPreview,
  DynamicFieldFormThumbnail,
} from "@/components/designs/forms/previews/dynamic-field-form-preview";
import {
  AutosaveFormPreview,
  AutosaveFormThumbnail,
} from "@/components/designs/forms/previews/autosave-form-preview";
import {
  ConfirmationFormPreview,
  ConfirmationFormThumbnail,
} from "@/components/designs/forms/previews/confirmation-form-preview";
import {
  EditableFormPreview,
  EditableFormThumbnail,
} from "@/components/designs/forms/previews/editable-form-preview";
import {
  AccordionFormPreview,
  AccordionFormThumbnail,
} from "@/components/designs/forms/previews/accordion-form-preview";
import {
  PasswordResetFormPreview,
  PasswordResetFormThumbnail,
} from "@/components/designs/forms/previews/password-reset-form-preview";
import {
  ChangePasswordFormPreview,
  ChangePasswordFormThumbnail,
} from "@/components/designs/forms/previews/change-password-form-preview";
import {
  TwoFactorFormPreview,
  TwoFactorFormThumbnail,
} from "@/components/designs/forms/previews/two-factor-form-preview";
import {
  ProfileEditFormPreview,
  ProfileEditFormThumbnail,
} from "@/components/designs/forms/previews/profile-edit-form-preview";
import {
  AccountSettingsFormPreview,
  AccountSettingsFormThumbnail,
} from "@/components/designs/forms/previews/account-settings-form-preview";
import {
  SecuritySettingsFormPreview,
  SecuritySettingsFormThumbnail,
} from "@/components/designs/forms/previews/security-settings-form-preview";
import {
  ShippingFormPreview,
  ShippingFormThumbnail,
} from "@/components/designs/forms/previews/shipping-form-preview";
import {
  CheckoutFormPreview,
  CheckoutFormThumbnail,
} from "@/components/designs/forms/previews/checkout-form-preview";
import {
  ProductRegistrationFormPreview,
  ProductRegistrationFormThumbnail,
} from "@/components/designs/forms/previews/product-registration-form-preview";
import {
  JobApplicationFormPreview,
  JobApplicationFormThumbnail,
} from "@/components/designs/forms/previews/job-application-form-preview";
import {
  EstimateRequestFormPreview,
  EstimateRequestFormThumbnail,
} from "@/components/designs/forms/previews/estimate-request-form-preview";
import {
  SurveyFormPreview,
  SurveyFormThumbnail,
} from "@/components/designs/forms/previews/survey-form-preview";
import {
  ReviewFormPreview,
  ReviewFormThumbnail,
} from "@/components/designs/forms/previews/review-form-preview";
import {
  InvitationFormPreview,
  InvitationFormThumbnail,
} from "@/components/designs/forms/previews/invitation-form-preview";
import {
  IdentityVerificationFormPreview,
  IdentityVerificationFormThumbnail,
} from "@/components/designs/forms/previews/identity-verification-form-preview";
import {
  EventRegistrationFormPreview,
  EventRegistrationFormThumbnail,
} from "@/components/designs/forms/previews/event-registration-form-preview";
import {
  ExpenseFormPreview,
  ExpenseFormThumbnail,
} from "@/components/designs/forms/previews/expense-form-preview";
import {
  LeaveRequestFormPreview,
  LeaveRequestFormThumbnail,
} from "@/components/designs/forms/previews/leave-request-form-preview";
import {
  CompanyRegistrationFormPreview,
  CompanyRegistrationFormThumbnail,
} from "@/components/designs/forms/previews/company-registration-form-preview";

export const expandedFormDesigns: Design[] = [
  {
    id: "floating-label-input",
    category: DesignCategory.form,
    name: "フローティングラベル入力",
    githubUrl: `${SOURCE_URL}/forms/fields/floating-label-input.tsx`,
    preview: FloatingLabelInputPreview,
    thumbnail: FloatingLabelInputThumbnail,
    fullWidth: false,
  },
  {
    id: "icon-input",
    category: DesignCategory.form,
    name: "アイコン付き入力",
    githubUrl: `${SOURCE_URL}/forms/fields/icon-input.tsx`,
    preview: IconInputPreview,
    thumbnail: IconInputThumbnail,
    fullWidth: false,
  },
  {
    id: "number-input",
    category: DesignCategory.form,
    name: "数値入力",
    githubUrl: `${SOURCE_URL}/forms/fields/number-input.tsx`,
    preview: NumberInputPreview,
    thumbnail: NumberInputThumbnail,
    fullWidth: false,
  },
  {
    id: "phone-input",
    category: DesignCategory.form,
    name: "電話番号入力",
    githubUrl: `${SOURCE_URL}/forms/fields/phone-input.tsx`,
    preview: PhoneInputPreview,
    thumbnail: PhoneInputThumbnail,
    fullWidth: false,
  },
  {
    id: "postal-code-input",
    category: DesignCategory.form,
    name: "郵便番号入力",
    githubUrl: `${SOURCE_URL}/forms/fields/postal-code-input.tsx`,
    preview: PostalCodeInputPreview,
    thumbnail: PostalCodeInputThumbnail,
    fullWidth: false,
  },
  {
    id: "textarea",
    category: DesignCategory.form,
    name: "複数行入力",
    githubUrl: `${SOURCE_URL}/forms/fields/textarea.tsx`,
    preview: TextareaPreview,
    thumbnail: TextareaThumbnail,
    fullWidth: false,
  },
  {
    id: "auto-resize-textarea",
    category: DesignCategory.form,
    name: "自動伸縮テキストエリア",
    githubUrl: `${SOURCE_URL}/forms/fields/auto-resize-textarea.tsx`,
    preview: AutoResizeTextareaPreview,
    thumbnail: AutoResizeTextareaThumbnail,
    fullWidth: false,
  },
  {
    id: "character-limit-input",
    category: DesignCategory.form,
    name: "文字数制限付き入力",
    githubUrl: `${SOURCE_URL}/forms/fields/character-limit-input.tsx`,
    preview: CharacterLimitInputPreview,
    thumbnail: CharacterLimitInputThumbnail,
    fullWidth: false,
  },
  {
    id: "date-input",
    category: DesignCategory.form,
    name: "日付入力",
    githubUrl: `${SOURCE_URL}/forms/fields/date-input.tsx`,
    preview: DateInputPreview,
    thumbnail: DateInputThumbnail,
    fullWidth: false,
  },
  {
    id: "time-input",
    category: DesignCategory.form,
    name: "時刻入力",
    githubUrl: `${SOURCE_URL}/forms/fields/time-input.tsx`,
    preview: TimeInputPreview,
    thumbnail: TimeInputThumbnail,
    fullWidth: false,
  },
  {
    id: "masked-input",
    category: DesignCategory.form,
    name: "形式を整える入力",
    githubUrl: `${SOURCE_URL}/forms/fields/masked-input.tsx`,
    preview: MaskedInputPreview,
    thumbnail: MaskedInputThumbnail,
    fullWidth: false,
  },
  {
    id: "currency-input",
    category: DesignCategory.form,
    name: "金額入力",
    githubUrl: `${SOURCE_URL}/forms/fields/currency-input.tsx`,
    preview: CurrencyInputPreview,
    thumbnail: CurrencyInputThumbnail,
    fullWidth: false,
  },
  {
    id: "color-input",
    category: DesignCategory.form,
    name: "色の選択",
    githubUrl: `${SOURCE_URL}/forms/fields/color-input.tsx`,
    preview: ColorInputPreview,
    thumbnail: ColorInputThumbnail,
    fullWidth: false,
  },
  {
    id: "date-range-input",
    category: DesignCategory.form,
    name: "日付範囲入力",
    githubUrl: `${SOURCE_URL}/forms/fields/date-range-input.tsx`,
    preview: DateRangeInputPreview,
    thumbnail: DateRangeInputThumbnail,
    fullWidth: false,
  },
  {
    id: "tag-input",
    category: DesignCategory.form,
    name: "タグ入力",
    githubUrl: `${SOURCE_URL}/forms/fields/tag-input.tsx`,
    preview: TagInputPreview,
    thumbnail: TagInputThumbnail,
    fullWidth: false,
  },
  {
    id: "radio-group",
    category: DesignCategory.form,
    name: "ラジオボタン",
    githubUrl: `${SOURCE_URL}/forms/selections/radio-group.tsx`,
    preview: RadioGroupPreview,
    thumbnail: RadioGroupThumbnail,
    fullWidth: false,
  },
  {
    id: "card-radio-group",
    category: DesignCategory.form,
    name: "カード型の単一選択",
    githubUrl: `${SOURCE_URL}/forms/selections/card-radio-group.tsx`,
    preview: CardRadioGroupPreview,
    thumbnail: CardRadioGroupThumbnail,
    fullWidth: false,
  },
  {
    id: "card-checkbox-group",
    category: DesignCategory.form,
    name: "カード型の複数選択",
    githubUrl: `${SOURCE_URL}/forms/selections/card-checkbox-group.tsx`,
    preview: CardCheckboxGroupPreview,
    thumbnail: CardCheckboxGroupThumbnail,
    fullWidth: false,
  },
  {
    id: "select-input",
    category: DesignCategory.form,
    name: "セレクトボックス",
    githubUrl: `${SOURCE_URL}/forms/selections/select-input.tsx`,
    preview: SelectInputPreview,
    thumbnail: SelectInputThumbnail,
    fullWidth: false,
  },
  {
    id: "searchable-select",
    category: DesignCategory.form,
    name: "検索付きセレクト",
    githubUrl: `${SOURCE_URL}/forms/selections/searchable-select.tsx`,
    preview: SearchableSelectPreview,
    thumbnail: SearchableSelectThumbnail,
    fullWidth: false,
  },
  {
    id: "segmented-control",
    category: DesignCategory.form,
    name: "セグメント選択",
    githubUrl: `${SOURCE_URL}/forms/selections/segmented-control.tsx`,
    preview: SegmentedControlPreview,
    thumbnail: SegmentedControlThumbnail,
    fullWidth: false,
  },
  {
    id: "combobox",
    category: DesignCategory.form,
    name: "入力と選択の組み合わせ",
    githubUrl: `${SOURCE_URL}/forms/selections/combobox.tsx`,
    preview: ComboboxPreview,
    thumbnail: ComboboxThumbnail,
    fullWidth: false,
  },
  {
    id: "range-slider",
    category: DesignCategory.form,
    name: "数値スライダー",
    githubUrl: `${SOURCE_URL}/forms/selections/range-slider.tsx`,
    preview: RangeSliderPreview,
    thumbnail: RangeSliderThumbnail,
    fullWidth: false,
  },
  {
    id: "dual-range-slider",
    category: DesignCategory.form,
    name: "最小値・最大値の範囲選択",
    githubUrl: `${SOURCE_URL}/forms/selections/dual-range-slider.tsx`,
    preview: DualRangeSliderPreview,
    thumbnail: DualRangeSliderThumbnail,
    fullWidth: false,
  },
  {
    id: "rating-input",
    category: DesignCategory.form,
    name: "星評価",
    githubUrl: `${SOURCE_URL}/forms/selections/rating-input.tsx`,
    preview: RatingInputPreview,
    thumbnail: RatingInputThumbnail,
    fullWidth: false,
  },
  {
    id: "tree-select",
    category: DesignCategory.form,
    name: "階層型選択",
    githubUrl: `${SOURCE_URL}/forms/selections/tree-select.tsx`,
    preview: TreeSelectPreview,
    thumbnail: TreeSelectThumbnail,
    fullWidth: false,
  },
  {
    id: "file-upload",
    category: DesignCategory.form,
    name: "ファイル選択",
    githubUrl: `${SOURCE_URL}/forms/uploads/file-upload.tsx`,
    preview: FileUploadPreview,
    thumbnail: FileUploadThumbnail,
    fullWidth: false,
  },
  {
    id: "dropzone-upload",
    category: DesignCategory.form,
    name: "ドラッグ＆ドロップ",
    githubUrl: `${SOURCE_URL}/forms/uploads/dropzone-upload.tsx`,
    preview: DropzoneUploadPreview,
    thumbnail: DropzoneUploadThumbnail,
    fullWidth: false,
  },
  {
    id: "image-upload",
    category: DesignCategory.form,
    name: "画像プレビュー",
    githubUrl: `${SOURCE_URL}/forms/uploads/image-upload.tsx`,
    preview: ImageUploadPreview,
    thumbnail: ImageUploadThumbnail,
    fullWidth: false,
  },
  {
    id: "file-upload-progress",
    category: DesignCategory.form,
    name: "アップロード進捗",
    githubUrl: `${SOURCE_URL}/forms/uploads/file-upload-progress.tsx`,
    preview: FileUploadProgressPreview,
    thumbnail: FileUploadProgressThumbnail,
    fullWidth: false,
  },
  {
    id: "image-crop-upload",
    category: DesignCategory.form,
    name: "画像トリミング",
    githubUrl: `${SOURCE_URL}/forms/uploads/image-crop-upload.tsx`,
    preview: ImageCropUploadPreview,
    thumbnail: ImageCropUploadThumbnail,
    fullWidth: false,
  },
  {
    id: "inline-form",
    category: DesignCategory.form,
    name: "横並びフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/inline-form.tsx`,
    preview: InlineFormPreview,
    thumbnail: InlineFormThumbnail,
    fullWidth: true,
  },
  {
    id: "horizontal-form",
    category: DesignCategory.form,
    name: "ラベル横並びフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/horizontal-form.tsx`,
    preview: HorizontalFormPreview,
    thumbnail: HorizontalFormThumbnail,
    fullWidth: true,
  },
  {
    id: "two-column-form",
    category: DesignCategory.form,
    name: "2カラムフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/two-column-form.tsx`,
    preview: TwoColumnFormPreview,
    thumbnail: TwoColumnFormThumbnail,
    fullWidth: true,
  },
  {
    id: "multi-step-form",
    category: DesignCategory.form,
    name: "ステップ形式フォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/multi-step-form.tsx`,
    preview: MultiStepFormPreview,
    thumbnail: MultiStepFormThumbnail,
    fullWidth: true,
  },
  {
    id: "wizard-form",
    category: DesignCategory.form,
    name: "分岐する申し込みフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/wizard-form.tsx`,
    preview: WizardFormPreview,
    thumbnail: WizardFormThumbnail,
    fullWidth: true,
  },
  {
    id: "conditional-form",
    category: DesignCategory.form,
    name: "条件付きフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/conditional-form.tsx`,
    preview: ConditionalFormPreview,
    thumbnail: ConditionalFormThumbnail,
    fullWidth: true,
  },
  {
    id: "dynamic-field-form",
    category: DesignCategory.form,
    name: "入力欄の追加・削除",
    githubUrl: `${SOURCE_URL}/forms/structures/dynamic-field-form.tsx`,
    preview: DynamicFieldFormPreview,
    thumbnail: DynamicFieldFormThumbnail,
    fullWidth: true,
  },
  {
    id: "autosave-form",
    category: DesignCategory.form,
    name: "自動保存フォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/autosave-form.tsx`,
    preview: AutosaveFormPreview,
    thumbnail: AutosaveFormThumbnail,
    fullWidth: true,
  },
  {
    id: "confirmation-form",
    category: DesignCategory.form,
    name: "確認画面付きフォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/confirmation-form.tsx`,
    preview: ConfirmationFormPreview,
    thumbnail: ConfirmationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "editable-form",
    category: DesignCategory.form,
    name: "閲覧・編集切り替え",
    githubUrl: `${SOURCE_URL}/forms/structures/editable-form.tsx`,
    preview: EditableFormPreview,
    thumbnail: EditableFormThumbnail,
    fullWidth: true,
  },
  {
    id: "accordion-form",
    category: DesignCategory.form,
    name: "折りたたみ式フォーム",
    githubUrl: `${SOURCE_URL}/forms/structures/accordion-form.tsx`,
    preview: AccordionFormPreview,
    thumbnail: AccordionFormThumbnail,
    fullWidth: true,
  },
  {
    id: "password-reset-form",
    category: DesignCategory.form,
    name: "パスワード再設定",
    githubUrl: `${SOURCE_URL}/forms/purposes/password-reset-form.tsx`,
    preview: PasswordResetFormPreview,
    thumbnail: PasswordResetFormThumbnail,
    fullWidth: true,
  },
  {
    id: "change-password-form",
    category: DesignCategory.form,
    name: "パスワード変更",
    githubUrl: `${SOURCE_URL}/forms/purposes/change-password-form.tsx`,
    preview: ChangePasswordFormPreview,
    thumbnail: ChangePasswordFormThumbnail,
    fullWidth: true,
  },
  {
    id: "two-factor-form",
    category: DesignCategory.form,
    name: "二要素認証",
    githubUrl: `${SOURCE_URL}/forms/purposes/two-factor-form.tsx`,
    preview: TwoFactorFormPreview,
    thumbnail: TwoFactorFormThumbnail,
    fullWidth: true,
  },
  {
    id: "profile-edit-form",
    category: DesignCategory.form,
    name: "プロフィール編集",
    githubUrl: `${SOURCE_URL}/forms/purposes/profile-edit-form.tsx`,
    preview: ProfileEditFormPreview,
    thumbnail: ProfileEditFormThumbnail,
    fullWidth: true,
  },
  {
    id: "account-settings-form",
    category: DesignCategory.form,
    name: "アカウント設定",
    githubUrl: `${SOURCE_URL}/forms/purposes/account-settings-form.tsx`,
    preview: AccountSettingsFormPreview,
    thumbnail: AccountSettingsFormThumbnail,
    fullWidth: true,
  },
  {
    id: "security-settings-form",
    category: DesignCategory.form,
    name: "セキュリティ設定",
    githubUrl: `${SOURCE_URL}/forms/purposes/security-settings-form.tsx`,
    preview: SecuritySettingsFormPreview,
    thumbnail: SecuritySettingsFormThumbnail,
    fullWidth: true,
  },
  {
    id: "shipping-form",
    category: DesignCategory.form,
    name: "配送先登録",
    githubUrl: `${SOURCE_URL}/forms/purposes/shipping-form.tsx`,
    preview: ShippingFormPreview,
    thumbnail: ShippingFormThumbnail,
    fullWidth: true,
  },
  {
    id: "checkout-form",
    category: DesignCategory.form,
    name: "購入手続き",
    githubUrl: `${SOURCE_URL}/forms/purposes/checkout-form.tsx`,
    preview: CheckoutFormPreview,
    thumbnail: CheckoutFormThumbnail,
    fullWidth: true,
  },
  {
    id: "product-registration-form",
    category: DesignCategory.form,
    name: "商品登録",
    githubUrl: `${SOURCE_URL}/forms/purposes/product-registration-form.tsx`,
    preview: ProductRegistrationFormPreview,
    thumbnail: ProductRegistrationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "job-application-form",
    category: DesignCategory.form,
    name: "求人応募",
    githubUrl: `${SOURCE_URL}/forms/purposes/job-application-form.tsx`,
    preview: JobApplicationFormPreview,
    thumbnail: JobApplicationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "estimate-request-form",
    category: DesignCategory.form,
    name: "見積もり依頼",
    githubUrl: `${SOURCE_URL}/forms/purposes/estimate-request-form.tsx`,
    preview: EstimateRequestFormPreview,
    thumbnail: EstimateRequestFormThumbnail,
    fullWidth: true,
  },
  {
    id: "survey-form",
    category: DesignCategory.form,
    name: "アンケート",
    githubUrl: `${SOURCE_URL}/forms/purposes/survey-form.tsx`,
    preview: SurveyFormPreview,
    thumbnail: SurveyFormThumbnail,
    fullWidth: true,
  },
  {
    id: "review-form",
    category: DesignCategory.form,
    name: "レビュー投稿",
    githubUrl: `${SOURCE_URL}/forms/purposes/review-form.tsx`,
    preview: ReviewFormPreview,
    thumbnail: ReviewFormThumbnail,
    fullWidth: true,
  },
  {
    id: "invitation-form",
    category: DesignCategory.form,
    name: "メンバー招待",
    githubUrl: `${SOURCE_URL}/forms/purposes/invitation-form.tsx`,
    preview: InvitationFormPreview,
    thumbnail: InvitationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "identity-verification-form",
    category: DesignCategory.form,
    name: "本人確認",
    githubUrl: `${SOURCE_URL}/forms/purposes/identity-verification-form.tsx`,
    preview: IdentityVerificationFormPreview,
    thumbnail: IdentityVerificationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "event-registration-form",
    category: DesignCategory.form,
    name: "イベント参加登録",
    githubUrl: `${SOURCE_URL}/forms/purposes/event-registration-form.tsx`,
    preview: EventRegistrationFormPreview,
    thumbnail: EventRegistrationFormThumbnail,
    fullWidth: true,
  },
  {
    id: "expense-form",
    category: DesignCategory.form,
    name: "経費申請",
    githubUrl: `${SOURCE_URL}/forms/purposes/expense-form.tsx`,
    preview: ExpenseFormPreview,
    thumbnail: ExpenseFormThumbnail,
    fullWidth: true,
  },
  {
    id: "leave-request-form",
    category: DesignCategory.form,
    name: "休暇申請",
    githubUrl: `${SOURCE_URL}/forms/purposes/leave-request-form.tsx`,
    preview: LeaveRequestFormPreview,
    thumbnail: LeaveRequestFormThumbnail,
    fullWidth: true,
  },
  {
    id: "company-registration-form",
    category: DesignCategory.form,
    name: "法人情報登録",
    githubUrl: `${SOURCE_URL}/forms/purposes/company-registration-form.tsx`,
    preview: CompanyRegistrationFormPreview,
    thumbnail: CompanyRegistrationFormThumbnail,
    fullWidth: true,
  },
];
