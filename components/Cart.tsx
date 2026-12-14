"use client";
import { signal, computed, Show } from "@takazudo/zfb/zudo-react";

function product(name: string, price: number) {
  const count = signal(0);
  const subtotal = computed(() => price * count.value);
  return { name, price, count, subtotal };
}

export default function Cart() {
  const products = [product("紅茶", 300), product("クッキー", 150)];
  const total = computed(() =>
    products.reduce((sum, p) => sum + p.subtotal.value, 0),
  );
  return (
    <section>
      {products.map(({ name, price, count, subtotal }) => (
        <div role="group" aria-label={name}>
          <strong>
            {name}（{price} 円）
          </strong>
          <button
            on:click={() => {
              count.value++;
            }}
          >
            追加
          </button>
          <Show when={computed(() => count.value > 0)}>
            {() => (
              <div>
                {count} 個 ／ {subtotal} 円
                <button
                  on:click={() => {
                    count.value--;
                  }}
                >
                  減らす
                </button>
                <button
                  on:click={() => {
                    count.value = 0;
                  }}
                >
                  取り除く
                </button>
              </div>
            )}
          </Show>
        </div>
      ))}
      <output>合計 {total} 円</output>
      <Show when={computed(() => total.value === 0)}>
        {() => <p>カートは空です。</p>}
      </Show>
    </section>
  );
}
