import { Check, Minus } from "lucide-react";

export function MatrixTable({
  roles,
  permissions,
}: {
  roles: readonly string[];
  permissions: readonly { name: string; allowed: readonly boolean[] }[];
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
