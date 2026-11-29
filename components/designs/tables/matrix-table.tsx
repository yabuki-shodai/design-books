"use client";

import { Check, Minus } from "lucide-react";
import { type ReactNode } from "react";

/**
 * 権限マトリクス
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function MatrixTable({
  roles,
  permissions,
}: {
  roles: readonly string[];
  permissions: readonly {
    name: string;
    allowed: readonly boolean[];
  }[];
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-neutral-200 bg-white">
      <table className="w-full min-w-[32rem] text-sm">
        <caption className="sr-only">役割別の操作権限</caption>
        <thead className="bg-neutral-50">
          <tr>
            <th scope="col" className="p-4 text-left font-medium">
              操作権限
            </th>
            {roles.map((role) => (
              <th key={role} scope="col" className="p-4 font-medium">
                {role}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {permissions.map((permission) => (
            <tr key={permission.name} className="border-t border-neutral-200">
              <th scope="row" className="p-4 text-left font-normal">
                {permission.name}
              </th>
              {roles.map((role, index) => (
                <td key={role} className="p-4 text-center">
                  {permission.allowed[index] ? (
                    <>
                      <Check aria-hidden="true" className="mx-auto size-4 text-emerald-700" />
                      <span className="sr-only">許可</span>
                    </>
                  ) : (
                    <>
                      <Minus aria-hidden="true" className="mx-auto size-4 text-neutral-400" />
                      <span className="sr-only">不可</span>
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TablePreviewFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full min-w-0 max-w-6xl p-4 sm:p-8 print:max-w-none print:p-0">
      {children}
    </div>
  );
}

const MatrixTablePreview = () => (
  <TablePreviewFrame>
    <MatrixTable
      roles={["管理者", "編集者", "閲覧者"]}
      permissions={[
        { name: "データの閲覧", allowed: [true, true, true] },
        { name: "データの編集", allowed: [true, true, false] },
        { name: "ユーザーの招待", allowed: [true, false, false] },
        { name: "請求情報の変更", allowed: [true, false, false] },
      ]}
    />
  </TablePreviewFrame>
);

export { MatrixTable };
export { MatrixTablePreview as Example };
