import { test as base, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { lessons } from "../components/lessons";

const test = base.extend({
  page: async ({ page }, use) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (["error", "warning"].includes(m.type())) errors.push(m.text());
    });
    await use(page);
    expect(errors).toEqual([]);
  },
});

test("index, navigation, source and layout", async ({ page }, info) => {
  await page.goto("/");
  await expect(page.locator("ol a")).toHaveCount(10);
  await page.screenshot({ path: info.outputPath("index.png") });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    page.viewportSize()!.width,
  );
  await page.locator("ol a").first().click();
  for (const [i, item] of lessons.entries()) {
    await expect(page).toHaveURL(item.href);
    await expect(page.locator("section")).toHaveCount(i === 9 ? 2 : 1);
    await expect(page.locator("nav a").first()).toHaveAttribute(
      "href",
      lessons[i - 1]?.href ?? "/",
    );
    expect(await page.locator("code").first().textContent()).toBe(
      readFileSync("components/" + item.component + ".tsx", "utf8"),
    );
    const layout = await page.evaluate(() => {
      const main = document.querySelector("main")!,
        section = document.querySelector("section")!;
      return {
        width: main.getBoundingClientRect().width,
        padding: getComputedStyle(section).paddingLeft,
        gap: getComputedStyle(document.querySelector("h2")!).marginTop,
        wrap: getComputedStyle(document.querySelector("pre")!).whiteSpace,
        overflow: [...document.querySelectorAll("html,main,section,pre,nav")]
          .filter((e) => e.scrollWidth > e.clientWidth + 1)
          .map((e) => e.tagName),
      };
    });
    const width = page.viewportSize()!.width;
    expect(layout.width).toBeCloseTo(Math.min(width * 0.92, 768), 1);
    expect(parseFloat(layout.padding)).toBeCloseTo(
      Math.max(16, Math.min(28, width * 0.03)),
      1,
    );
    expect(layout.gap).toBe("28px");
    expect(layout.wrap).toBe("pre-wrap");
    expect(layout.overflow).toEqual([]);
    if (i === 0) console.log(width, layout);
    await page.screenshot({ path: info.outputPath(item.slug + ".png") });
    await page.locator("nav a").last().click();
  }
  await expect(page).toHaveURL("/");
});

for (const { slug, href } of lessons) {
  test(slug, async ({ page: p }, info) => {
    if (slug === "timer") {
      await p.addInitScript(() => {
        const ids = new Set<number>();
        const start = window.setInterval.bind(window),
          stop = window.clearInterval.bind(window);
        window.setInterval = (fn, delay, ...args) => {
          const id = start(fn, delay, ...args);
          if (delay === 1000) ids.add(id);
          return id;
        };
        window.clearInterval = (id) => {
          ids.delete(Number(id));
          stop(id);
        };
        Object.assign(window, { activeTimers: () => ids.size });
      });
    }
    await p.goto(href, { waitUntil: "load" });
    const button = (name: string) =>
      p.getByRole("button", { name, exact: true }).first();
    const click = (name: string) => button(name).click();
    const output = p.locator("output"),
      section = p.locator("section");
    switch (slug) {
      case "counter": {
        const values = p.locator("dd");
        await expect(values).toHaveText(["0", "0"]);
        await p.keyboard.press("Tab");
        await p.keyboard.press("Tab");
        await expect(button("+1 する")).toBeFocused();
        expect(
          await button("+1 する").evaluate(
            (e) => getComputedStyle(e).outlineStyle,
          ),
        ).toBe("solid");
        await p.keyboard.press("Enter");
        await expect(values).toHaveText(["1", "0"]);
        await click("リセット");
        await expect(values).toHaveText(["0", "0"]);
        await click("−1 する");
        await expect(values).toHaveText(["-1", "0"]);
        break;
      }
      case "computed":
        await click("1 個追加");
        await expect(output).toHaveText("合計 400 円");
        await click("単価切替");
        await expect(output).toHaveText("合計 600 円");
        await click("1 個減らす");
        await expect(output).toHaveText("合計 300 円");
        break;
      case "show":
        await expect(section).toContainText("閉じています");
        await click("メモ欄を切替");
        await p.locator("input").fill("仮");
        await click("メモ欄を切替");
        await expect(p.locator("input")).toHaveCount(0);
        await click("メモ欄を切替");
        await expect(p.locator("input")).toHaveValue("");
        break;
      case "todos": {
        await p.getByLabel("新しいタスク").fill("散歩");
        await click("追加");
        const box = p.getByLabel("本を読む");
        await box.check();
        const original = await box.elementHandle();
        await click("逆順にする");
        await expect(p.locator("li").first()).toContainText("散歩");
        await expect(box).toBeChecked();
        expect(await box.evaluate((e, old) => e === old, original)).toBe(true);
        await click("削除");
        await click("削除");
        await expect(section).toContainText("タスクはありません");
        break;
      }
      case "forms":
        await p.getByLabel("名前").fill("楓");
        await p.getByLabel("メモ").fill("朝");
        await p.getByLabel("通知を受け取る").check();
        await p.getByLabel("電話").check();
        await p.locator("select").selectOption("緑");
        await expect(output).toHaveText("楓 ／ 朝 ／ 通知あり ／ 電話 ／ 緑");
        await click("リセット");
        await expect(output).toHaveText("葵 ／ ／ 通知なし ／ メール ／ 青");
        await expect(p.getByLabel("名前")).toHaveValue("葵");
        await expect(p.locator("textarea")).toHaveValue("");
        await expect(p.getByLabel("メール")).toBeChecked();
        await expect(p.locator("select")).toHaveValue("青");
        await expect(p.getByLabel("通知を受け取る")).not.toBeChecked();
        break;
      case "search":
        for (const [term, n] of [
          ["東京", 2],
          ["大阪", 0],
          ["", 3],
        ] as const) {
          await p.locator("input").fill(term);
          await expect(output).toHaveText(n + " 件");
          await expect(p.locator("li")).toHaveCount(n);
          if (!n) await expect(section).toContainText("該当する本はありません");
        }
        break;
      case "cart":
        await click("追加");
        await click("追加");
        await p
          .getByRole("group", { name: "クッキー" })
          .getByText("追加")
          .click();
        await expect(output).toHaveText("合計 750 円");
        await click("減らす");
        await expect(output).toHaveText("合計 450 円");
        await click("取り除く");
        await expect(output).toHaveText("合計 150 円");
        await click("取り除く");
        await expect(section).toContainText("カートは空");
        break;
      case "timer": {
        const count = () => p.evaluate(() => (window as any).activeTimers());
        for (let i = 0; i < 3; i++) {
          await click("時計を表示・破棄");
          await expect.poll(count).toBe(1);
          await expect(output).toHaveText("0 秒");
          if (!i) {
            await expect(output).toHaveText("1 秒");
            await click("停止");
            await expect.poll(count).toBe(0);
            await click("再開");
            await expect(output).toHaveText("2 秒");
          }
          await click("時計を表示・破棄");
          await expect.poll(count).toBe(0);
          await expect(output).toHaveCount(0);
        }
        break;
      }
      case "error":
        await click("境界の外 0");
        await click("表示を失敗させる");
        await expect(p.getByRole("alert")).toHaveText(
          /^(Error: プレビューに失敗しました)\s*復旧$/,
        );
        await p.screenshot({ path: info.outputPath("failure.png") });
        await click("境界の外 1");
        await click("復旧");
        await expect(button("境界の外 2")).toBeVisible();
        await expect(button("表示を失敗させる")).toBeVisible();
        await expect(p.getByRole("alert")).toHaveCount(0);
        break;
      case "islands":
        await expect(output).toHaveText([
          "0 票 ／ 操作可能",
          "0 票 ／ 操作可能",
        ]);
        await click("夜に投票");
        await expect(output).toHaveText([
          "0 票 ／ 操作可能",
          "1 票 ／ 操作可能",
        ]);
        await click("朝に投票");
        await expect(output).toHaveText([
          "1 票 ／ 操作可能",
          "1 票 ／ 操作可能",
        ]);
        break;
      default:
        throw Error(slug);
    }
  });
}
test("SSG before activation", async ({ browser }) => {
  const page = await browser.newPage({
    javaScriptEnabled: false,
    baseURL: "http://127.0.0.1:4377",
  });
  await page.goto("/islands/");
  await expect(page.locator("output")).toHaveText([
    "0 票 ／ 静的 HTML",
    "0 票 ／ 静的 HTML",
  ]);
  await expect(page.locator("h1")).toBeVisible();
  await page.close();
});
