"use client";
import { signal, Show, getScope } from "@takazudo/zfb/zudo-react";

function Clock() {
  const scope = getScope();
  const running = signal(false),
    seconds = signal(0);
  scope.onActivate(() => {
    running.value = true;
  });
  scope.effect(() => {
    if (!running.value) return;
    const id = window.setInterval(() => {
      seconds.value++;
    }, 1000);
    return () => window.clearInterval(id);
  });
  return (
    <div>
      <output>{seconds} 秒</output>
      <button
        on:click={() => {
          running.value = false;
        }}
      >
        停止
      </button>
      <button
        on:click={() => {
          running.value = true;
        }}
      >
        再開
      </button>
    </div>
  );
}

export default function Timer() {
  const mounted = signal(false);
  return (
    <section>
      <button
        on:click={() => {
          mounted.value = !mounted.value;
        }}
      >
        時計を表示・破棄
      </button>
      <Show when={mounted}>{() => <Clock />}</Show>
    </section>
  );
}
