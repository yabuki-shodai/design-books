import { DesignCategory } from "@/data/categories";
import * as Dialogs from "@/components/designs/dialogs";
import { SOURCE_URL, type Design } from "@/data/design/types";

export const modalDesigns: Design[] = [
  {
    id: "completion-dialog",
    category: DesignCategory.modal,
    name: "完了ダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/completion-dialog.tsx`,
    preview: Dialogs.CompletionDialog,
  },
  {
    id: "confirmation-dialog",
    category: DesignCategory.modal,
    name: "確認ダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/confirmation-dialog.tsx`,
    preview: Dialogs.ConfirmationDialog,
  },
  {
    id: "danger-dialog",
    category: DesignCategory.modal,
    name: "危険操作ダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/danger-dialog.tsx`,
    preview: Dialogs.DangerDialog,
  },
  {
    id: "filter-dialog",
    category: DesignCategory.modal,
    name: "絞り込みダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/filter-dialog.tsx`,
    preview: Dialogs.FilterDialog,
  },
  {
    id: "form-dialog",
    category: DesignCategory.modal,
    name: "フォームダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/form-dialog.tsx`,
    preview: Dialogs.FormDialog,
  },
  {
    id: "notice-dialog",
    category: DesignCategory.modal,
    name: "お知らせダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/notice-dialog.tsx`,
    preview: Dialogs.NoticeDialog,
  },
  {
    id: "preview-dialog",
    category: DesignCategory.modal,
    name: "プレビューダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/preview-dialog.tsx`,
    preview: Dialogs.PreviewDialog,
  },
  {
    id: "sheet-dialog",
    category: DesignCategory.modal,
    name: "シートダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/sheet-dialog.tsx`,
    preview: Dialogs.SheetDialog,
  },
];
