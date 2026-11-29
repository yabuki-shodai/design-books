"use client";

import { useRef, useState } from "react";
import {
  ClipboardList,
  LayoutDashboard,
  CheckCheck,
  Search,
  Plus,
  Bell,
  Menu,
  X,
  Download,
} from "lucide-react";
import { SortableTable } from "@/components/designs/tables/sortable-table";
import type { TableColumn } from "@/components/designs/tables/table-types";
import "./shigoto-daicho.css";

type Order = {
  id: string;
  customer: string;
  subject: string;
  amount: number;
  date: string;
  status: "未対応" | "進行中" | "完了";
  owner: string;
};
const initialOrders: Order[] = [
  {
    id: "OR-1048",
    customer: "青葉デザイン",
    subject: "会社案内パンフレット",
    amount: 128000,
    date: "2026-12-04",
    status: "未対応",
    owner: "佐藤",
  },
  {
    id: "OR-1047",
    customer: "小春商店",
    subject: "冬季販促チラシ",
    amount: 45000,
    date: "2026-12-02",
    status: "進行中",
    owner: "鈴木",
  },
  {
    id: "OR-1046",
    customer: "山辺工務店",
    subject: "現場掲示パネル",
    amount: 86000,
    date: "2026-12-01",
    status: "進行中",
    owner: "佐藤",
  },
  {
    id: "OR-1045",
    customer: "日々の珈琲",
    subject: "ショップカード",
    amount: 24000,
    date: "2026-11-30",
    status: "未対応",
    owner: "高橋",
  },
  {
    id: "OR-1044",
    customer: "つばめ文具",
    subject: "商品カタログ",
    amount: 215000,
    date: "2026-11-30",
    status: "進行中",
    owner: "鈴木",
  },
  {
    id: "OR-1043",
    customer: "緑野不動産",
    subject: "物件紹介リーフレット",
    amount: 68000,
    date: "2026-11-28",
    status: "完了",
    owner: "高橋",
  },
  {
    id: "OR-1042",
    customer: "あさぎ企画",
    subject: "イベントポスター",
    amount: 52000,
    date: "2026-11-27",
    status: "完了",
    owner: "佐藤",
  },
  {
    id: "OR-1041",
    customer: "小春商店",
    subject: "店頭案内POP",
    amount: 18000,
    date: "2026-11-26",
    status: "完了",
    owner: "鈴木",
  },
];
const statusClass = {
  未対応: "pt-statusPending",
  進行中: "pt-statusProgress",
  完了: "pt-statusDone",
};
const yen = (n: number) =>
  new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" }).format(n);

export function AdminTemplate() {
  const [orders, setOrders] = useState(initialOrders);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("すべて");
  const [owner, setOwner] = useState("すべて");
  const [menu, setMenu] = useState(false);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState<Order | null>(null);
  const [formRevision, setFormRevision] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const filtered = orders.filter(
    (o) =>
      (status === "すべて" || o.status === status) &&
      (owner === "すべて" || o.owner === owner) &&
      `${o.id} ${o.customer} ${o.subject}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const openOrder = (order: Order | null) => {
    setEditing(order);
    setFormRevision((v) => v + 1);
    setDeleteConfirm(false);
    dialog.current?.showModal();
  };
  const selectView = (value: string) => {
    setStatus(value);
    setMenu(false);
  };
  const columns: TableColumn<Order>[] = [
    {
      key: "id",
      label: "受注番号",
      value: (o) => o.id,
      render: (o) => (
        <button type="button" className="pt-orderLink" onClick={() => openOrder(o)}>
          {o.id}
        </button>
      ),
    },
    {
      key: "customer",
      label: "取引先 / 案件名",
      value: (o) => o.customer,
      render: (o) => (
        <div className="pt-customerCell">
          <strong>{o.customer}</strong>
          <span>{o.subject}</span>
        </div>
      ),
    },
    { key: "date", label: "納期", value: (o) => o.date },
    {
      key: "amount",
      label: "受注金額",
      value: (o) => o.amount,
      align: "right",
      render: (o) => yen(o.amount),
    },
    {
      key: "status",
      label: "ステータス",
      value: (o) => o.status,
      render: (o) => <span className={`pt-status ${statusClass[o.status]}`}>{o.status}</span>,
    },
    { key: "owner", label: "担当者", value: (o) => o.owner },
  ];
  const exportCsv = () => {
    const rows = [
      ["受注番号", "取引先", "案件名", "納期", "受注金額", "ステータス", "担当者"],
      ...filtered.map((o) => [o.id, o.customer, o.subject, o.date, o.amount, o.status, o.owner]),
    ];
    const csv =
      "\uFEFF" +
      rows
        .map((row) => row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(","))
        .join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "受注一覧.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage(`${filtered.length}件の受注をCSV出力しました。`);
  };
  return (
    <div id="top" className={`pt-template pt-shigoto-daicho`}>
      <aside className={`pt-adminSidebar ${menu ? "pt-sidebarOpen" : ""}`}>
        <a href="#top" className="pt-adminLogo">
          <ClipboardList aria-hidden="true" />
          しごと台帳
        </a>
        <button
          type="button"
          className="pt-sidebarClose"
          onClick={() => setMenu(false)}
          aria-label="メニューを閉じる"
        >
          <X />
        </button>
        <p className="pt-workspaceLabel">緑野印刷 / 営業部</p>
        <nav aria-label="業務メニュー">
          <p>受注管理</p>
          {[
            ["すべて", "受注一覧", LayoutDashboard],
            ["未対応", "未対応の受注", ClipboardList],
            ["完了", "完了一覧", CheckCheck],
          ].map(([value, label, Icon]) => (
            <button
              type="button"
              key={String(value)}
              className={status === value ? "pt-sidebarActive" : ""}
              onClick={() => selectView(String(value))}
            >
              {typeof Icon !== "string" && <Icon size={18} aria-hidden="true" />}
              {String(label)}
            </button>
          ))}
        </nav>
        <div className="pt-sidebarBottom">
          <span className="pt-avatar">佐</span>
          <div>
            佐藤 花子<small>営業部・管理者</small>
          </div>
        </div>
      </aside>
      {menu && (
        <button
          className="pt-sidebarBackdrop"
          type="button"
          aria-label="メニューを閉じる"
          onClick={() => setMenu(false)}
        />
      )}
      <div className="pt-adminBody">
        <header className="pt-adminHeader">
          <button
            className="pt-adminMenuToggle"
            aria-label="業務メニューを開く"
            aria-expanded={menu}
            type="button"
            onClick={() => setMenu(true)}
          >
            <Menu />
          </button>
          <p>
            ワークスペース <span>/</span> 受注管理
          </p>
          <details className="pt-notification">
            <summary aria-label="通知">
              <Bell size={19} />
              <span>2</span>
            </summary>
            <div>
              <strong>通知</strong>
              <p>未対応の受注が{orders.filter((o) => o.status === "未対応").length}件あります。</p>
              <p>入力した変更は、この画面を閉じるまで保持されます。</p>
            </div>
          </details>
          <span className="pt-headerAvatar">佐</span>
        </header>
        <main id="main-content" className="pt-adminMain">
          <div className="pt-adminTitle">
            <div>
              <p>営業管理</p>
              <h1>受注一覧</h1>
              <p>受注から納品まで、案件の進み具合を確認できます。</p>
            </div>
            <button type="button" className="pt-button" onClick={() => openOrder(null)}>
              <Plus size={17} aria-hidden="true" />
              受注を登録
            </button>
          </div>
          <section aria-label="受注サマリー" className="pt-adminStats">
            <div>
              <p>受注件数</p>
              <strong>
                {orders.length}
                <small>件</small>
              </strong>
            </div>
            <div>
              <p>対応が必要な受注</p>
              <strong>
                {orders.filter((o) => o.status === "未対応").length}
                <small>件</small>
              </strong>
            </div>
            <div>
              <p>進行中の受注金額</p>
              <strong>
                {yen(
                  orders.filter((o) => o.status === "進行中").reduce((sum, o) => sum + o.amount, 0),
                )}
              </strong>
            </div>
          </section>
          <section className="pt-ordersPanel" aria-labelledby="orders-heading">
            <div className="pt-orderTabs" aria-label="受注のステータス">
              {["すべて", "未対応", "進行中", "完了"].map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={status === value}
                  onClick={() => setStatus(value)}
                  className={status === value ? "pt-orderTabActive" : ""}
                >
                  {value}
                  <span>
                    {value === "すべて"
                      ? orders.length
                      : orders.filter((o) => o.status === value).length}
                  </span>
                </button>
              ))}
            </div>
            <div className="pt-orderFilters">
              <h2 id="orders-heading" className="pt-srOnly">
                受注データ
              </h2>
              <label className="pt-orderSearch">
                <Search size={17} aria-hidden="true" />
                <span className="pt-srOnly">受注番号・取引先・案件名で検索</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="受注番号・取引先・案件名で検索"
                />
              </label>
              <label>
                担当者
                <select value={owner} onChange={(e) => setOwner(e.target.value)}>
                  {["すべて", "佐藤", "鈴木", "高橋"].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
              <button type="button" className="pt-exportButton" onClick={exportCsv}>
                <Download size={16} aria-hidden="true" />
                CSV出力
              </button>
            </div>
            {filtered.length > 0 ? (
              <SortableTable
                rows={filtered}
                columns={columns}
                label="受注一覧。受注番号を選択すると詳細を編集できます"
                className="pt-orderTable"
              />
            ) : (
              <div className="pt-orderEmpty">
                <h3>該当する受注がありません</h3>
                <p>検索語句や絞り込み条件を変更してください。</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setStatus("すべて");
                    setOwner("すべて");
                  }}
                >
                  条件をリセット
                </button>
              </div>
            )}
            <div className="pt-orderBottom">
              <span>
                {filtered.length}件 / 全{orders.length}件
              </span>
              <p>受注番号から詳細の確認・編集ができます</p>
            </div>
          </section>
          <p role="status" className="pt-adminMessage">
            {message}
          </p>
          <p className="pt-adminLocalNote">
            操作内容はこの画面内で保持されます。再読み込みすると初期状態に戻ります。
          </p>
        </main>
        <footer className="pt-adminFooter">
          しごと台帳 <span>© 緑野印刷</span>
        </footer>
      </div>
      <dialog
        ref={dialog}
        className="pt-orderDialog"
        aria-labelledby="order-dialog-title"
        onClose={() => setDeleteConfirm(false)}
      >
        <div className="pt-dialogHeader">
          <h2 id="order-dialog-title">{editing ? "受注を編集" : "受注を登録"}</h2>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="閉じる">
            <X />
          </button>
        </div>
        <form
          key={formRevision}
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const customer = String(f.get("customer")).trim(),
              subject = String(f.get("subject")).trim();
            if (!customer || !subject) {
              setMessage("取引先と案件名には文字を入力してください。");
              return;
            }
            const order: Order = {
              id:
                editing?.id ??
                `OR-${Math.max(1048, ...orders.map((o) => Number(o.id.slice(3)))) + 1}`,
              customer,
              subject,
              amount: Number(f.get("amount")),
              date: String(f.get("date")),
              status: String(f.get("status")) as Order["status"],
              owner: String(f.get("owner")),
            };
            setOrders((current) =>
              editing ? current.map((o) => (o.id === editing.id ? order : o)) : [order, ...current],
            );
            setMessage(`${order.id}を${editing ? "更新" : "登録"}しました。`);
            dialog.current?.close();
          }}
        >
          <label>
            取引先（必須）
            <input name="customer" required maxLength={60} defaultValue={editing?.customer} />
          </label>
          <label>
            案件名（必須）
            <input name="subject" required maxLength={100} defaultValue={editing?.subject} />
          </label>
          <div className="pt-formGrid">
            <label>
              納期（必須）
              <input
                name="date"
                type="date"
                required
                defaultValue={editing?.date ?? "2026-12-01"}
              />
            </label>
            <label>
              受注金額・円（必須）
              <input
                name="amount"
                type="number"
                min="0"
                max="999999999"
                step="1"
                required
                defaultValue={editing?.amount ?? 0}
              />
            </label>
            <label>
              ステータス
              <select name="status" defaultValue={editing?.status ?? "未対応"}>
                {["未対応", "進行中", "完了"].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              担当者
              <select name="owner" defaultValue={editing?.owner ?? "佐藤"}>
                {["佐藤", "鈴木", "高橋"].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="pt-dialogActions">
            {editing && (
              <button
                type="button"
                className="pt-deleteButton"
                onClick={() => setDeleteConfirm(!deleteConfirm)}
              >
                削除
              </button>
            )}
            <button type="button" onClick={() => dialog.current?.close()}>
              キャンセル
            </button>
            <button className="pt-button" type="submit">
              {editing ? "変更を保存" : "登録する"}
            </button>
          </div>
          {deleteConfirm && (
            <div className="pt-deleteConfirm">
              <p>この受注を削除しますか？</p>
              <button
                type="button"
                onClick={() => {
                  setOrders((current) => current.filter((o) => o.id !== editing?.id));
                  setMessage(`${editing?.id}を削除しました。`);
                  dialog.current?.close();
                }}
              >
                削除を確定する
              </button>
              <button type="button" onClick={() => setDeleteConfirm(false)}>
                戻る
              </button>
            </div>
          )}
        </form>
      </dialog>
    </div>
  );
}
