import { Example as BarLoadingExample } from "@/components/designs/loadings/bar-loading";
import { Example as SpinnerLoadingExample } from "@/components/designs/loadings/spinner-loading";
import { Example as NoFavoritesEmptyStateExample } from "@/components/designs/empty-states/no-favorites-empty-state";
import { Example as NoNotificationsEmptyStateExample } from "@/components/designs/empty-states/no-notifications-empty-state";
import { Example as NoPostsEmptyStateExample } from "@/components/designs/empty-states/no-posts-empty-state";
import { Example as NoSearchResultsEmptyStateExample } from "@/components/designs/empty-states/no-search-results-empty-state";
import { Example as SuccessAlertExample } from "@/components/designs/feedback/success-alert";
import { Example as ErrorAlertExample } from "@/components/designs/feedback/error-alert";
import { Example as WarningAlertExample } from "@/components/designs/feedback/warning-alert";
import { Example as InfoAlertExample } from "@/components/designs/feedback/info-alert";
import { Example as ToastNotificationExample } from "@/components/designs/feedback/toast-notification";
import { Example as DismissibleAlertExample } from "@/components/designs/feedback/dismissible-alert";
import { Example as ActionAlertExample } from "@/components/designs/feedback/action-alert";
import { Example as NotificationBannerExample } from "@/components/designs/feedback/notification-banner";
import { Example as DotsLoadingExample } from "@/components/designs/feedback/dots-loading";
import { Example as LinearProgressExample } from "@/components/designs/feedback/linear-progress";
import { Example as CircularProgressExample } from "@/components/designs/feedback/circular-progress";
import { Example as CardSkeletonExample } from "@/components/designs/feedback/card-skeleton";
import { Example as ListSkeletonExample } from "@/components/designs/feedback/list-skeleton";
import { Example as TableSkeletonExample } from "@/components/designs/feedback/table-skeleton";
import { Example as StepProgressExample } from "@/components/designs/feedback/step-progress";
import { Example as UploadProgressExample } from "@/components/designs/feedback/upload-progress";
import { Example as ButtonLoadingExample } from "@/components/designs/feedback/button-loading";
import { Example as EmptyStateExample } from "@/components/designs/feedback/empty-state";
import { Example as NetworkErrorExample } from "@/components/designs/feedback/network-error";
import { Example as NotFoundStateExample } from "@/components/designs/feedback/not-found-state";
import { Example as AccessDeniedStateExample } from "@/components/designs/feedback/access-denied-state";
import { Example as MaintenanceStateExample } from "@/components/designs/feedback/maintenance-state";
import { Example as SuccessStateExample } from "@/components/designs/feedback/success-state";
import { Example as FailureStateExample } from "@/components/designs/feedback/failure-state";
import { Example as SimpleTooltipExample } from "@/components/designs/feedback/simple-tooltip";
import { Example as DescriptionTooltipExample } from "@/components/designs/feedback/description-tooltip";
import { Example as ShortcutTooltipExample } from "@/components/designs/feedback/shortcut-tooltip";
import { Example as HelpPopoverExample } from "@/components/designs/feedback/help-popover";
import { Example as ConnectionStatusExample } from "@/components/designs/feedback/connection-status";
import { Example as SavingStatusExample } from "@/components/designs/feedback/saving-status";
import { Example as SyncStatusExample } from "@/components/designs/feedback/sync-status";
import { Example as PasswordStrengthExample } from "@/components/designs/feedback/password-strength";
import { Example as CharacterCounterExample } from "@/components/designs/feedback/character-counter";
import { Example as CopyFeedbackExample } from "@/components/designs/feedback/copy-feedback";
import { Example as NotificationStackExample } from "@/components/designs/feedback/notification-stack";
import { Example as NotificationCenterExample } from "@/components/designs/feedback/notification-center";
import { Example as ConfettiFeedbackExample } from "@/components/designs/feedback/confetti-feedback";
import { Example as UpdateNotificationExample } from "@/components/designs/feedback/update-notification";
import { Example as SessionExpiredNoticeExample } from "@/components/designs/feedback/session-expired-notice";
import { Example as CookieConsentBannerExample } from "@/components/designs/feedback/cookie-consent-banner";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const feedbackDesigns: Design[] = [
  {
    id: "bar-loading",
    category: DesignCategory.feedback,
    name: "バーローディング",
    githubUrl: `${SOURCE_URL}/loadings/bar-loading.tsx`,
    preview: BarLoadingExample,
  },
  {
    id: "spinner-loading",
    category: DesignCategory.feedback,
    name: "スピナーローディング",
    githubUrl: `${SOURCE_URL}/loadings/spinner-loading.tsx`,
    preview: SpinnerLoadingExample,
  },
  {
    id: "no-favorites-empty-state",
    category: DesignCategory.feedback,
    name: "お気に入りなしの空状態",
    githubUrl: `${SOURCE_URL}/empty-states/no-favorites-empty-state.tsx`,
    preview: NoFavoritesEmptyStateExample,
  },
  {
    id: "no-notifications-empty-state",
    category: DesignCategory.feedback,
    name: "通知なしの空状態",
    githubUrl: `${SOURCE_URL}/empty-states/no-notifications-empty-state.tsx`,
    preview: NoNotificationsEmptyStateExample,
  },
  {
    id: "no-posts-empty-state",
    category: DesignCategory.feedback,
    name: "投稿なしの空状態",
    githubUrl: `${SOURCE_URL}/empty-states/no-posts-empty-state.tsx`,
    preview: NoPostsEmptyStateExample,
  },
  {
    id: "no-search-results-empty-state",
    category: DesignCategory.feedback,
    name: "検索結果なしの空状態",
    githubUrl: `${SOURCE_URL}/empty-states/no-search-results-empty-state.tsx`,
    preview: NoSearchResultsEmptyStateExample,
  },

  {
    id: "success-alert",
    category: DesignCategory.feedback,
    name: "成功通知",
    githubUrl: `${SOURCE_URL}/feedback/success-alert.tsx`,
    preview: SuccessAlertExample,
  },
  {
    id: "error-alert",
    category: DesignCategory.feedback,
    name: "エラー通知",
    githubUrl: `${SOURCE_URL}/feedback/error-alert.tsx`,
    preview: ErrorAlertExample,
  },
  {
    id: "warning-alert",
    category: DesignCategory.feedback,
    name: "警告通知",
    githubUrl: `${SOURCE_URL}/feedback/warning-alert.tsx`,
    preview: WarningAlertExample,
  },
  {
    id: "info-alert",
    category: DesignCategory.feedback,
    name: "情報通知",
    githubUrl: `${SOURCE_URL}/feedback/info-alert.tsx`,
    preview: InfoAlertExample,
  },
  {
    id: "toast-notification",
    category: DesignCategory.feedback,
    name: "トースト通知",
    githubUrl: `${SOURCE_URL}/feedback/toast-notification.tsx`,
    preview: ToastNotificationExample,
  },
  {
    id: "dismissible-alert",
    category: DesignCategory.feedback,
    name: "閉じるボタン付き通知",
    githubUrl: `${SOURCE_URL}/feedback/dismissible-alert.tsx`,
    preview: DismissibleAlertExample,
  },
  {
    id: "action-alert",
    category: DesignCategory.feedback,
    name: "アクション付き通知",
    githubUrl: `${SOURCE_URL}/feedback/action-alert.tsx`,
    preview: ActionAlertExample,
  },
  {
    id: "notification-banner",
    category: DesignCategory.feedback,
    name: "通知バナー",
    githubUrl: `${SOURCE_URL}/feedback/notification-banner.tsx`,
    preview: NotificationBannerExample,
    fullWidth: true,
  },
  {
    id: "dots-loading",
    category: DesignCategory.feedback,
    name: "ドットローディング",
    githubUrl: `${SOURCE_URL}/feedback/dots-loading.tsx`,
    preview: DotsLoadingExample,
  },
  {
    id: "linear-progress",
    category: DesignCategory.feedback,
    name: "バー型プログレス",
    githubUrl: `${SOURCE_URL}/feedback/linear-progress.tsx`,
    preview: LinearProgressExample,
  },
  {
    id: "circular-progress",
    category: DesignCategory.feedback,
    name: "円形プログレス",
    githubUrl: `${SOURCE_URL}/feedback/circular-progress.tsx`,
    preview: CircularProgressExample,
  },
  {
    id: "card-skeleton",
    category: DesignCategory.feedback,
    name: "カードスケルトン",
    githubUrl: `${SOURCE_URL}/feedback/card-skeleton.tsx`,
    preview: CardSkeletonExample,
  },
  {
    id: "list-skeleton",
    category: DesignCategory.feedback,
    name: "リストスケルトン",
    githubUrl: `${SOURCE_URL}/feedback/list-skeleton.tsx`,
    preview: ListSkeletonExample,
  },
  {
    id: "table-skeleton",
    category: DesignCategory.feedback,
    name: "テーブルスケルトン",
    githubUrl: `${SOURCE_URL}/feedback/table-skeleton.tsx`,
    preview: TableSkeletonExample,
  },
  {
    id: "step-progress",
    category: DesignCategory.feedback,
    name: "処理ステップ",
    githubUrl: `${SOURCE_URL}/feedback/step-progress.tsx`,
    preview: StepProgressExample,
  },
  {
    id: "upload-progress",
    category: DesignCategory.feedback,
    name: "アップロード進捗",
    githubUrl: `${SOURCE_URL}/feedback/upload-progress.tsx`,
    preview: UploadProgressExample,
  },
  {
    id: "button-loading",
    category: DesignCategory.feedback,
    name: "ボタンローディング",
    githubUrl: `${SOURCE_URL}/feedback/button-loading.tsx`,
    preview: ButtonLoadingExample,
  },
  {
    id: "empty-state",
    category: DesignCategory.feedback,
    name: "データなしの空状態",
    githubUrl: `${SOURCE_URL}/feedback/empty-state.tsx`,
    preview: EmptyStateExample,
  },
  {
    id: "network-error",
    category: DesignCategory.feedback,
    name: "ネットワークエラー",
    githubUrl: `${SOURCE_URL}/feedback/network-error.tsx`,
    preview: NetworkErrorExample,
  },
  {
    id: "not-found-state",
    category: DesignCategory.feedback,
    name: "404エラー",
    githubUrl: `${SOURCE_URL}/feedback/not-found-state.tsx`,
    preview: NotFoundStateExample,
  },
  {
    id: "access-denied-state",
    category: DesignCategory.feedback,
    name: "アクセス権限なし",
    githubUrl: `${SOURCE_URL}/feedback/access-denied-state.tsx`,
    preview: AccessDeniedStateExample,
  },
  {
    id: "maintenance-state",
    category: DesignCategory.feedback,
    name: "メンテナンス状態",
    githubUrl: `${SOURCE_URL}/feedback/maintenance-state.tsx`,
    preview: MaintenanceStateExample,
  },
  {
    id: "success-state",
    category: DesignCategory.feedback,
    name: "登録完了",
    githubUrl: `${SOURCE_URL}/feedback/success-state.tsx`,
    preview: SuccessStateExample,
  },
  {
    id: "failure-state",
    category: DesignCategory.feedback,
    name: "処理失敗",
    githubUrl: `${SOURCE_URL}/feedback/failure-state.tsx`,
    preview: FailureStateExample,
  },
  {
    id: "simple-tooltip",
    category: DesignCategory.feedback,
    name: "基本ツールチップ",
    githubUrl: `${SOURCE_URL}/feedback/simple-tooltip.tsx`,
    preview: SimpleTooltipExample,
  },
  {
    id: "description-tooltip",
    category: DesignCategory.feedback,
    name: "説明付きツールチップ",
    githubUrl: `${SOURCE_URL}/feedback/description-tooltip.tsx`,
    preview: DescriptionTooltipExample,
  },
  {
    id: "shortcut-tooltip",
    category: DesignCategory.feedback,
    name: "ショートカットツールチップ",
    githubUrl: `${SOURCE_URL}/feedback/shortcut-tooltip.tsx`,
    preview: ShortcutTooltipExample,
  },
  {
    id: "help-popover",
    category: DesignCategory.feedback,
    name: "補足情報ポップオーバー",
    githubUrl: `${SOURCE_URL}/feedback/help-popover.tsx`,
    preview: HelpPopoverExample,
  },
  {
    id: "connection-status",
    category: DesignCategory.feedback,
    name: "接続状態",
    githubUrl: `${SOURCE_URL}/feedback/connection-status.tsx`,
    preview: ConnectionStatusExample,
  },
  {
    id: "saving-status",
    category: DesignCategory.feedback,
    name: "保存状態",
    githubUrl: `${SOURCE_URL}/feedback/saving-status.tsx`,
    preview: SavingStatusExample,
  },
  {
    id: "sync-status",
    category: DesignCategory.feedback,
    name: "同期状態",
    githubUrl: `${SOURCE_URL}/feedback/sync-status.tsx`,
    preview: SyncStatusExample,
  },
  {
    id: "password-strength",
    category: DesignCategory.feedback,
    name: "パスワード強度",
    githubUrl: `${SOURCE_URL}/feedback/password-strength.tsx`,
    preview: PasswordStrengthExample,
  },
  {
    id: "character-counter",
    category: DesignCategory.feedback,
    name: "文字数カウンター",
    githubUrl: `${SOURCE_URL}/feedback/character-counter.tsx`,
    preview: CharacterCounterExample,
  },
  {
    id: "copy-feedback",
    category: DesignCategory.feedback,
    name: "コピー結果",
    githubUrl: `${SOURCE_URL}/feedback/copy-feedback.tsx`,
    preview: CopyFeedbackExample,
  },
  {
    id: "notification-stack",
    category: DesignCategory.feedback,
    name: "通知スタック",
    githubUrl: `${SOURCE_URL}/feedback/notification-stack.tsx`,
    preview: NotificationStackExample,
  },
  {
    id: "notification-center",
    category: DesignCategory.feedback,
    name: "通知センター",
    githubUrl: `${SOURCE_URL}/feedback/notification-center.tsx`,
    preview: NotificationCenterExample,
  },
  {
    id: "confetti-feedback",
    category: DesignCategory.feedback,
    name: "紙吹雪フィードバック",
    githubUrl: `${SOURCE_URL}/feedback/confetti-feedback.tsx`,
    preview: ConfettiFeedbackExample,
  },
  {
    id: "update-notification",
    category: DesignCategory.feedback,
    name: "アップデート通知",
    githubUrl: `${SOURCE_URL}/feedback/update-notification.tsx`,
    preview: UpdateNotificationExample,
  },
  {
    id: "session-expired-notice",
    category: DesignCategory.feedback,
    name: "セッション期限切れ通知",
    githubUrl: `${SOURCE_URL}/feedback/session-expired-notice.tsx`,
    preview: SessionExpiredNoticeExample,
  },
  {
    id: "cookie-consent-banner",
    category: DesignCategory.feedback,
    name: "Cookie利用同意",
    githubUrl: `${SOURCE_URL}/feedback/cookie-consent-banner.tsx`,
    preview: CookieConsentBannerExample,
    fullWidth: true,
  },
];
