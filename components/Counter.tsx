"use client";
import { signal } from "@takazudo/zfb/zudo-react";

export default function Counter() {
  const count = signal(0);
  return (
    <section aria-label="数字の比較">
      <dl>
        <div>
          <dt>signal ｜ 追従</dt>
          <dd aria-live="polite">{count}</dd>
        </div>
        <div>
          <dt>.value ｜ 初期値</dt>
          <dd>{count.value}</dd>
        </div>
      </dl>
      <button
        on:click={() => {
          count.value += 1;
        }}
      >
        +1 する
      </button>
      <button
        on:click={() => {
          count.value -= 1;
        }}
      >
        −1 する
      </button>
      <button
        on:click={() => {
          count.value = 0;
        }}
      >
        リセット
      </button>
    </section>
  );
}
