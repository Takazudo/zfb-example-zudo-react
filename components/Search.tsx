"use client";
import { signal, computed, For, Show } from "@takazudo/zfb/zudo-react";

export default function Search() {
  const books = ["東京の散歩道", "京都の散歩道", "東京の喫茶店"];
  const query = signal("");
  const matches = computed(() =>
    books.filter((book) => book.includes(query.value.trim())),
  );
  return (
    <section>
      <label>
        書名で検索
        <input type="search" modelValue={query} />
      </label>
      <output>{computed(() => matches.value.length)} 件</output>
      <Show
        when={computed(() => matches.value.length > 0)}
        fallback={() => <p>該当する本はありません。</p>}
      >
        {() => (
          <ul>
            <For each={matches} by={(title) => title}>
              {(title) => <li>{title}</li>}
            </For>
          </ul>
        )}
      </Show>
    </section>
  );
}
