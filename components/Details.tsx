"use client";
import { signal, Show } from "@takazudo/zfb/zudo-react";

export default function Details() {
  const open = signal(false);
  return (
    <section>
      <button
        on:click={() => {
          open.value = !open.value;
        }}
      >
        メモ欄を切替
      </button>
      <Show when={open} fallback={() => <p>メモ欄は閉じています。</p>}>
        {() => (
          <label>
            一時メモ
            <input />
          </label>
        )}
      </Show>
    </section>
  );
}
