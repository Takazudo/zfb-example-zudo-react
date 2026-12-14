"use client";
import { signal, computed } from "@takazudo/zfb/zudo-react";

export default function Profile() {
  const name = signal("葵"),
    note = signal(""),
    notice = signal(false);
  const method = signal("メール"),
    color = signal("青");
  function reset() {
    name.value = "葵";
    note.value = "";
    notice.value = false;
    method.value = "メール";
    color.value = "青";
  }
  return (
    <section>
      <label>
        名前
        <input modelValue={name} />
      </label>
      <label>
        メモ
        <textarea modelValue={note} />
      </label>
      <label>
        <input type="checkbox" modelChecked={notice} />
        通知を受け取る
      </label>
      <fieldset>
        <legend>連絡方法</legend>
        <label>
          <input
            type="radio"
            name="method"
            value="メール"
            modelValue={method}
          />
          メール
        </label>
        <label>
          <input type="radio" name="method" value="電話" modelValue={method} />
          電話
        </label>
      </fieldset>
      <label>
        テーマ
        <select modelValue={color}>
          <option value="青">青</option>
          <option value="緑">緑</option>
        </select>
      </label>
      <output>
        {name} ／ {note} ／{" "}
        {computed(() => (notice.value ? "通知あり" : "通知なし"))} ／ {method}{" "}
        ／ {color}
      </output>
      <button on:click={reset}>リセット</button>
    </section>
  );
}
