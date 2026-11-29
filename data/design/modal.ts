import { Example as CompletionDialogExample } from "@/components/designs/dialogs/completion-dialog";
import { Example as ConfirmationDialogExample } from "@/components/designs/dialogs/confirmation-dialog";
import { Example as DangerDialogExample } from "@/components/designs/dialogs/danger-dialog";
import { Example as FilterDialogExample } from "@/components/designs/dialogs/filter-dialog";
import { Example as FormDialogExample } from "@/components/designs/dialogs/form-dialog";
import { Example as NoticeDialogExample } from "@/components/designs/dialogs/notice-dialog";
import { Example as PreviewDialogExample } from "@/components/designs/dialogs/preview-dialog";
import { Example as SheetDialogExample } from "@/components/designs/dialogs/sheet-dialog";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const modalDesigns: Design[] = [
  {
    id: "completion-dialog",
    category: DesignCategory.modal,
    name: "完了ダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/completion-dialog.tsx`,
    preview: CompletionDialogExample,
  },
  {
    id: "confirmation-dialog",
    category: DesignCategory.modal,
    name: "確認ダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/confirmation-dialog.tsx`,
    preview: ConfirmationDialogExample,
  },
  {
    id: "danger-dialog",
    category: DesignCategory.modal,
    name: "危険操作ダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/danger-dialog.tsx`,
    preview: DangerDialogExample,
  },
  {
    id: "filter-dialog",
    category: DesignCategory.modal,
    name: "絞り込みダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/filter-dialog.tsx`,
    preview: FilterDialogExample,
  },
  {
    id: "form-dialog",
    category: DesignCategory.modal,
    name: "フォームダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/form-dialog.tsx`,
    preview: FormDialogExample,
  },
  {
    id: "notice-dialog",
    category: DesignCategory.modal,
    name: "お知らせダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/notice-dialog.tsx`,
    preview: NoticeDialogExample,
  },
  {
    id: "preview-dialog",
    category: DesignCategory.modal,
    name: "プレビューダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/preview-dialog.tsx`,
    preview: PreviewDialogExample,
  },
  {
    id: "sheet-dialog",
    category: DesignCategory.modal,
    name: "シートダイアログ",
    githubUrl: `${SOURCE_URL}/dialogs/sheet-dialog.tsx`,
    preview: SheetDialogExample,
  },
];
