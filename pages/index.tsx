import { Island } from "@takazudo/zfb";
import Counter from "../components/Counter";

export default function Index() {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charset="utf-8" />
        <title>{"zudo-react | 押すと、どちらが変わる？"}</title>
      </head>
      <body>
        <main>
          <header><strong>zudo-react</strong><span>EXAMPLE 01</span></header>
          <h1>押すと、どちらが変わる？</h1>
          <p>「+1 する」を押してみてください。どちらの数字も、同じ count から作っています。</p>
          <Island when="load"><Counter /></Island>
          <h2>ここに注目</h2>
          <pre tabindex={0}><code>{"<dd aria-live=\"polite\">{count}</dd>\n<dd>{count.value}</dd>"}</code></pre>
          <p>JSX に signal を渡すと表示が追従します。セットアップ中に .value を読むと、その時点の数値が残ります。</p>
          <footer><span>components/Counter.tsx</span><a href="https://zfb.zudolab.dev/docs/zudo-react/">Docs ↗</a></footer>
        </main>
      </body>
    </html>
  );
}
