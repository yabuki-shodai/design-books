import { Example as BackgroundFocusInputExample } from "@/components/designs/inputs/background-focus-input";
import { Example as BlueRingInputExample } from "@/components/designs/inputs/blue-ring-input";
import { Example as ErrorInputExample } from "@/components/designs/inputs/error-input";
import { Example as GreenRingInputExample } from "@/components/designs/inputs/green-ring-input";
import { Example as LabelHighlightInputExample } from "@/components/designs/inputs/label-highlight-input";
import { Example as OtpInputExample } from "@/components/designs/inputs/otp-input";
import { Example as UnderlineFocusInputExample } from "@/components/designs/inputs/underline-focus-input";
import { Example as PasswordInputExample } from "@/components/designs/inputs/password-input";
import { Example as LoginFormWithPasswordRequirementsExample } from "@/components/designs/forms/login-form-with-password-requirements";
import { Example as BlogPostFormExample } from "@/components/designs/forms/blog-post-form";
import { Example as CodeLoginFormExample } from "@/components/designs/forms/code-login-form";
import { Example as ContactFormExample } from "@/components/designs/forms/contact-form";
import { Example as LoginFormWithGoogleExample } from "@/components/designs/forms/login-form-with-google";
import { Example as LoginFormExample } from "@/components/designs/forms/login-form";
import { Example as ReservationFormExample } from "@/components/designs/forms/reservation-form";
import { Example as SignupFormWithGoogleExample } from "@/components/designs/forms/signup-form-with-google";
import { Example as SignupFormExample } from "@/components/designs/forms/signup-form";
import { Example as SimpleSignupFormExample } from "@/components/designs/forms/simple-signup-form";
import { Example as BulkSelectCheckboxExample } from "@/components/designs/checkbox/bulk-select-checkbox";
import { Example as DescriptiveCheckboxExample } from "@/components/designs/checkbox/descriptive-checkbox";
import { Example as FilterCheckboxExample } from "@/components/designs/checkbox/filter-checkbox";
import { Example as TermsCheckboxExample } from "@/components/designs/checkbox/terms-checkbox";
import { Example as DescriptiveSwitchExample } from "@/components/designs/switches/descriptive-switch";
import { Example as NotificationSwitchExample } from "@/components/designs/switches/notification-switch";
import { Example as PublishSwitchExample } from "@/components/designs/switches/publish-switch";
import { Example as SettingsSwitchGroupExample } from "@/components/designs/switches/settings-switch-group";
import { Example as DarkModeToggleExample } from "@/components/designs/togles/dark-mode-toggle";
import { Example as MultiSelectChiptsExample } from "@/components/designs/togles/multi-select-chipts";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";
import { expandedFormDesigns } from "./form-expansion";

export const formDesigns: Design[] = [
  ...expandedFormDesigns,
  {
    id: "background-focus-input",
    category: DesignCategory.form,
    name: "背景フォーカス入力欄",
    githubUrl: `${SOURCE_URL}/inputs/background-focus-input.tsx`,
    preview: BackgroundFocusInputExample,
  },
  {
    id: "blue-ring-input",
    category: DesignCategory.form,
    name: "青リング入力欄",
    githubUrl: `${SOURCE_URL}/inputs/blue-ring-input.tsx`,
    preview: BlueRingInputExample,
  },
  {
    id: "error-input",
    category: DesignCategory.form,
    name: "エラー入力欄",
    githubUrl: `${SOURCE_URL}/inputs/error-input.tsx`,
    preview: ErrorInputExample,
  },
  {
    id: "green-ring-input",
    category: DesignCategory.form,
    name: "緑リング入力欄",
    githubUrl: `${SOURCE_URL}/inputs/green-ring-input.tsx`,
    preview: GreenRingInputExample,
  },
  {
    id: "label-highlight-input",
    category: DesignCategory.form,
    name: "ラベル強調入力欄",
    githubUrl: `${SOURCE_URL}/inputs/label-highlight-input.tsx`,
    preview: LabelHighlightInputExample,
  },
  {
    id: "otp-input",
    category: DesignCategory.form,
    name: "認証コード入力欄",
    githubUrl: `${SOURCE_URL}/inputs/otp-input.tsx`,
    preview: OtpInputExample,
  },
  {
    id: "underline-focus-input",
    category: DesignCategory.form,
    name: "下線フォーカス入力欄",
    githubUrl: `${SOURCE_URL}/inputs/underline-focus-input.tsx`,
    preview: UnderlineFocusInputExample,
  },
  {
    id: "password-input",
    category: DesignCategory.form,
    name: "パスワード入力欄",
    githubUrl: `${SOURCE_URL}/inputs/password-input.tsx`,
    preview: PasswordInputExample,
  },
  {
    id: "login-form-with-password-requirements",
    category: DesignCategory.form,
    name: "条件表示付きログインフォーム",
    githubUrl: `${SOURCE_URL}/forms/login-form-with-password-requirements.tsx`,
    preview: LoginFormWithPasswordRequirementsExample,
  },
  {
    id: "blog-post-form",
    category: DesignCategory.form,
    name: "ブログ投稿フォーム",
    githubUrl: `${SOURCE_URL}/forms/blog-post-form.tsx`,
    preview: BlogPostFormExample,
  },
  {
    id: "code-login-form",
    category: DesignCategory.form,
    name: "コードログインフォーム",
    githubUrl: `${SOURCE_URL}/forms/code-login-form.tsx`,
    preview: CodeLoginFormExample,
  },
  {
    id: "contact-form",
    category: DesignCategory.form,
    name: "お問い合わせフォーム",
    githubUrl: `${SOURCE_URL}/forms/contact-form.tsx`,
    preview: ContactFormExample,
  },
  {
    id: "login-form-with-google",
    category: DesignCategory.form,
    name: "Googleログイン付きフォーム",
    githubUrl: `${SOURCE_URL}/forms/login-form-with-google.tsx`,
    preview: LoginFormWithGoogleExample,
  },
  {
    id: "login-form",
    category: DesignCategory.form,
    name: "ログインフォーム",
    githubUrl: `${SOURCE_URL}/forms/login-form.tsx`,
    preview: LoginFormExample,
  },
  {
    id: "reservation-form",
    category: DesignCategory.form,
    name: "予約フォーム",
    githubUrl: `${SOURCE_URL}/forms/reservation-form.tsx`,
    preview: ReservationFormExample,
  },
  {
    id: "signup-form-with-google",
    category: DesignCategory.form,
    name: "Google登録付きフォーム",
    githubUrl: `${SOURCE_URL}/forms/signup-form-with-google.tsx`,
    preview: SignupFormWithGoogleExample,
  },
  {
    id: "signup-form",
    category: DesignCategory.form,
    name: "会員登録フォーム",
    githubUrl: `${SOURCE_URL}/forms/signup-form.tsx`,
    preview: SignupFormExample,
  },
  {
    id: "simple-signup-form",
    category: DesignCategory.form,
    name: "シンプル会員登録フォーム",
    githubUrl: `${SOURCE_URL}/forms/simple-signup-form.tsx`,
    preview: SimpleSignupFormExample,
  },
  {
    id: "bulk-select-checkbox",
    category: DesignCategory.form,
    name: "一括選択チェックボックス",
    githubUrl: `${SOURCE_URL}/checkbox/bulk-select-checkbox.tsx`,
    preview: BulkSelectCheckboxExample,
  },
  {
    id: "descriptive-checkbox",
    category: DesignCategory.form,
    name: "説明付きチェックボックス",
    githubUrl: `${SOURCE_URL}/checkbox/descriptive-checkbox.tsx`,
    preview: DescriptiveCheckboxExample,
  },
  {
    id: "filter-checkbox",
    category: DesignCategory.form,
    name: "絞り込みチェックボックス",
    githubUrl: `${SOURCE_URL}/checkbox/filter-checkbox.tsx`,
    preview: FilterCheckboxExample,
  },
  {
    id: "terms-checkbox",
    category: DesignCategory.form,
    name: "利用規約チェックボックス",
    githubUrl: `${SOURCE_URL}/checkbox/terms-checkbox.tsx`,
    preview: TermsCheckboxExample,
  },
  {
    id: "descriptive-switch",
    category: DesignCategory.form,
    name: "説明付きスイッチ",
    githubUrl: `${SOURCE_URL}/switches/descriptive-switch.tsx`,
    preview: DescriptiveSwitchExample,
  },
  {
    id: "notification-switch",
    category: DesignCategory.form,
    name: "通知スイッチ",
    githubUrl: `${SOURCE_URL}/switches/notification-switch.tsx`,
    preview: NotificationSwitchExample,
  },
  {
    id: "publish-switch",
    category: DesignCategory.form,
    name: "公開スイッチ",
    githubUrl: `${SOURCE_URL}/switches/publish-switch.tsx`,
    preview: PublishSwitchExample,
  },
  {
    id: "settings-switch-group",
    category: DesignCategory.form,
    name: "設定グループスイッチ",
    githubUrl: `${SOURCE_URL}/switches/settings-switch-group.tsx`,
    preview: SettingsSwitchGroupExample,
  },
  {
    id: "dark-mode-toggle",
    category: DesignCategory.form,
    name: "ダークモード切り替え",
    githubUrl: `${SOURCE_URL}/togles/dark-mode-toggle.tsx`,
    preview: DarkModeToggleExample,
  },
  {
    id: "multi-select-chipts",
    category: DesignCategory.form,
    name: "複数選択チップ",
    githubUrl: `${SOURCE_URL}/togles/multi-select-chipts.tsx`,
    preview: MultiSelectChiptsExample,
  },
];
