"use client";

/**
 * ユーザーテーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const users = [
  {
    name: "山田 花子",
    email: "hanako.yamada@example.co.jp",
    role: "管理者",
    lastLogin: "2026/03/29 09:14",
  },
  {
    name: "佐藤 健",
    email: "ken.sato@example.co.jp",
    role: "編集者",
    lastLogin: "2026/03/28 18:02",
  },
  {
    name: "鈴木 美咲",
    email: "misaki.suzuki@example.co.jp",
    role: "閲覧のみ",
    lastLogin: "2026/03/27 13:46",
  },
] as const;

const UserTable = () => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      <table className="w-full text-left text-sm text-gray-600">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="px-4 py-3 font-medium">氏名</th>
            <th className="px-4 py-3 font-medium">メールアドレス</th>
            <th className="px-4 py-3 font-medium">権限</th>
            <th className="px-4 py-3 font-medium">最終ログイン</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.email} className="border-t border-gray-100">
              <td className="px-4 py-3 text-gray-900">{user.name}</td>
              <td className="px-4 py-3">{user.email}</td>
              <td className="px-4 py-3">{user.role}</td>
              <td className="px-4 py-3">{user.lastLogin}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export { UserTable };
export { UserTable as Example };
