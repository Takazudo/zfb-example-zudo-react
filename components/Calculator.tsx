"use client";
import { signal, computed } from "@takazudo/zfb/zudo-react";

export default function Calculator() {
  const quantity = signal(1),
    price = signal(200);
  const total = computed(() => quantity.value * price.value);
  return (
    <section>
      <div>
        数量 {quantity} 個{" "}
        <button
          on:click={() => {
            quantity.value++;
          }}
        >
          1 個追加
        </button>
        <button
          on:click={() => {
            quantity.value = Math.max(0, quantity.value - 1);
          }}
        >
          1 個減らす
        </button>
      </div>
      <div>
        単価 {price} 円{" "}
        <button
          on:click={() => {
            price.value = price.value === 200 ? 300 : 200;
          }}
        >
          単価切替
        </button>
      </div>
      <output>合計 {total} 円</output>
    </section>
  );
}
