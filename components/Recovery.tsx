"use client";
import { signal, ErrorBoundary } from "@takazudo/zfb/zudo-react";

export default function Recovery() {
  const broken = signal(false),
    clicks = signal(0);
  return (
    <section>
      <button
        on:click={() => {
          clicks.value++;
        }}
      >
        境界の外 {clicks}
      </button>
      <ErrorBoundary
        resetKey={broken}
        fallback={(error) => (
          <div role="alert">
            {String(error)}
            <button
              on:click={() => {
                broken.value = false;
              }}
            >
              復旧
            </button>
          </div>
        )}
      >
        {() => {
          if (broken.value) throw new Error("プレビューに失敗しました");
          return (
            <button
              on:click={() => {
                broken.value = true;
              }}
            >
              表示を失敗させる
            </button>
          );
        }}
      </ErrorBoundary>
    </section>
  );
}
