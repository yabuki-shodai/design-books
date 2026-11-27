"use client";

import { useId, useState, type FormEvent } from "react";
import { NativeAccordion } from "./native-accordion";
import type { AccordionItem, AccordionProps } from "./accordion-types";

type FilterEntry = { id: string; name: string; department: string };
const entries: FilterEntry[] = [
  { id: "1", name: "山田 花子", department: "営業部" },
  { id: "2", name: "佐藤 健", department: "開発部" },
  { id: "3", name: "鈴木 美咲", department: "総務部" },
  { id: "4", name: "田中 直樹", department: "開発部" },
];

export function FilterAccordion({ items, ...props }: AccordionProps = {}) {
  const id = useId();
  const [results, setResults] = useState(entries);
  const defaultItems: AccordionItem[] = [
    {
      id: "keyword",
      title: "キーワード",
      content: (
        <label className="block" htmlFor={id}>
          氏名
          <input
            id={id}
            name="query"
            type="search"
            placeholder="氏名を入力"
            className="mt-2 block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 outline-none focus:border-blue-600"
          />
        </label>
      ),
    },
    {
      id: "department",
      title: "部署",
      content: (
        <fieldset className="space-y-3">
          <legend className="sr-only">部署で絞り込み</legend>
          {["営業部", "開発部", "総務部"].map((department) => (
            <label key={department} className="flex items-center gap-3">
              <input
                type="checkbox"
                name="department"
                value={department}
                className="size-4 accent-neutral-900"
              />
              {department}
            </label>
          ))}
        </fieldset>
      ),
    },
  ];
  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const query = String(data.get("query") ?? "").trim();
    const departments = data.getAll("department").map(String);
    setResults(
      entries.filter(
        (entry) =>
          entry.name.includes(query) &&
          (!departments.length || departments.includes(entry.department)),
      ),
    );
  }
  return (
    <div className="w-full space-y-5">
      <form onSubmit={apply}>
        <NativeAccordion
          items={items ?? defaultItems}
          mode="multiple"
          defaultOpenIds={["keyword", "department"]}
          variant="filled"
          {...props}
        />
        <button
          type="submit"
          className="mt-4 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          絞り込む
        </button>
      </form>
      <div role="status" className="text-sm text-neutral-600">
        {results.length}件
      </div>
      <ul className="divide-y divide-neutral-200 rounded-lg border border-neutral-200">
        {results.map((entry) => (
          <li key={entry.id} className="flex justify-between gap-4 px-4 py-3 text-sm">
            <span>{entry.name}</span>
            <span className="text-neutral-500">{entry.department}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
