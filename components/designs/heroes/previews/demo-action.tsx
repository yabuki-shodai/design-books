"use client";
import { useId, useRef, useState, type FormEvent } from "react";
export function DemoAction({
  label,
  title,
  description,
  form = false,
}: {
  label: string;
  title: string;
  description: string;
  form?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [done, setDone] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(true);
  }
  return (
    <>
      <button
        className="hj-demo-action"
        type="button"
        onClick={() => {
          setDone(false);
          ref.current?.showModal();
        }}
      >
        {label}
        <span aria-hidden="true">→</span>
      </button>
      <dialog className="hj-dialog" ref={ref} aria-labelledby={id}>
        <h2 id={id}>{title}</h2>
        <p>{description}</p>
        {form && !done && (
          <form onSubmit={submit}>
            <label>
              お名前
              <input
                required
                name="name"
                autoComplete="name"
                pattern={".*\\S.*"}
                title="空白以外のお名前を入力してください"
              />
            </label>
            <label>
              メールアドレス
              <input required name="email" type="email" autoComplete="email" />
            </label>
            <button type="submit">内容を確認する</button>
          </form>
        )}
        {done && <p role="status">入力内容を確認しました。送信・予約は行われません。</p>}
        <form method="dialog">
          <button type="submit" autoFocus>
            閉じる
          </button>
        </form>
      </dialog>
    </>
  );
}
