"use client";
import { signal, computed, For, Show } from "@takazudo/zfb/zudo-react";

export default function Todos() {
  let nextId = 1;
  const draft = signal("");
  const tasks = signal([{ id: 0, title: "本を読む", done: signal(false) }]);
  function add() {
    const title = draft.value.trim();
    if (!title) return;
    tasks.value = [
      ...tasks.value,
      { id: nextId++, title, done: signal(false) },
    ];
    draft.value = "";
  }
  return (
    <section>
      <label>
        新しいタスク
        <input modelValue={draft} />
      </label>
      <button on:click={add}>追加</button>
      <button
        on:click={() => {
          tasks.value = [...tasks.value].reverse();
        }}
      >
        逆順にする
      </button>
      <Show when={computed(() => tasks.value.length === 0)}>
        {() => <p>タスクはありません。</p>}
      </Show>
      <ul>
        <For each={tasks} by={(task) => task.id}>
          {(item) => {
            const task = item.value;
            return (
              <li>
                <label>
                  <input type="checkbox" modelChecked={task.done} />
                  {task.title}
                </label>
                <button
                  on:click={() => {
                    tasks.value = tasks.value.filter((t) => t.id !== task.id);
                  }}
                >
                  削除
                </button>
              </li>
            );
          }}
        </For>
      </ul>
    </section>
  );
}
