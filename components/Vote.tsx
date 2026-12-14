"use client";
import { signal, getScope } from "@takazudo/zfb/zudo-react";

export default function Vote({ name }: { name: string }) {
  const votes = signal(0),
    phase = signal("静的 HTML");
  getScope().onActivate(() => {
    phase.value = "操作可能";
  });
  return (
    <section>
      <button
        on:click={() => {
          votes.value++;
        }}
      >
        {name}に投票
      </button>
      <output>
        {votes} 票 ／ {phase}
      </output>
    </section>
  );
}
