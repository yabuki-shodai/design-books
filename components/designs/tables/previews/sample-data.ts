import type { TableColumn } from "../table-types";

export type SampleTableRow = {
  id: string;
  name: string;
  department: string;
  amount: number;
  updatedAt: string;
  email: string;
};
export const sampleRows: SampleTableRow[] = [
  {
    id: "u1",
    name: "山田 花子",
    department: "営業部",
    amount: 12800,
    updatedAt: "2026/11/25",
    email: "hanako.yamada@example.com",
  },
  {
    id: "u2",
    name: "佐藤 健",
    department: "開発部",
    amount: 8400,
    updatedAt: "2026/11/24",
    email: "ken.sato@example.com",
  },
  {
    id: "u3",
    name: "鈴木 美咲",
    department: "総務部",
    amount: 15600,
    updatedAt: "2026/11/23",
    email: "misaki.suzuki@example.com",
  },
  {
    id: "u4",
    name: "田中 直樹",
    department: "開発部",
    amount: 7200,
    updatedAt: "2026/11/22",
    email: "naoki.tanaka@example.com",
  },
  {
    id: "u5",
    name: "伊藤 彩",
    department: "営業部",
    amount: 9600,
    updatedAt: "2026/11/21",
    email: "aya.ito@example.com",
  },
  {
    id: "u6",
    name: "渡辺 翔",
    department: "総務部",
    amount: 4800,
    updatedAt: "2026/11/20",
    email: "sho.watanabe@example.com",
  },
  {
    id: "u7",
    name: "中村 優子",
    department: "営業部",
    amount: 18000,
    updatedAt: "2026/11/19",
    email: "yuko.nakamura@example.com",
  },
  {
    id: "u8",
    name: "小林 大輔",
    department: "開発部",
    amount: 11200,
    updatedAt: "2026/11/18",
    email: "daisuke.kobayashi@example.com",
  },
  {
    id: "u9",
    name: "加藤 真央",
    department: "総務部",
    amount: 6400,
    updatedAt: "2026/11/17",
    email: "mao.kato@example.com",
  },
  {
    id: "u10",
    name: "吉田 裕介",
    department: "営業部",
    amount: 13600,
    updatedAt: "2026/11/16",
    email: "yusuke.yoshida@example.com",
  },
  {
    id: "u11",
    name: "山本 沙織",
    department: "開発部",
    amount: 8800,
    updatedAt: "2026/11/15",
    email: "saori.yamamoto@example.com",
  },
  {
    id: "u12",
    name: "松本 航",
    department: "総務部",
    amount: 5200,
    updatedAt: "2026/11/14",
    email: "wataru.matsumoto@example.com",
  },
];
export const sampleColumns: TableColumn<SampleTableRow>[] = [
  { key: "name", label: "氏名", value: (row) => row.name, rowHeader: true },
  { key: "department", label: "部署", value: (row) => row.department },
  {
    key: "amount",
    label: "月額費用",
    value: (row) => row.amount,
    align: "right",
    render: (row) => `¥${row.amount.toLocaleString("ja-JP")}`,
  },
  { key: "updatedAt", label: "更新日", value: (row) => row.updatedAt },
];
