import boundaries from "../pages/islands.tsx?raw";
import Calculator from "./Calculator.tsx?raw";
import Cart from "./Cart.tsx?raw";
import Counter from "./Counter.tsx?raw";
import Details from "./Details.tsx?raw";
import Profile from "./Profile.tsx?raw";
import Recovery from "./Recovery.tsx?raw";
import Search from "./Search.tsx?raw";
import Timer from "./Timer.tsx?raw";
import Todos from "./Todos.tsx?raw";
import Vote from "./Vote.tsx?raw";
const sources: Record<string, string> = {
  Calculator,
  Cart,
  Counter,
  Details,
  Profile,
  Recovery,
  Search,
  Timer,
  Todos,
  Vote,
};
import type { Child } from "@takazudo/zfb/zudo-react";
import { lessons } from "./lessons";

export function Shell({
  title,
  label,
  children,
}: {
  title: string;
  label: string;
  children: Child;
}) {
  return (
    <html lang="ja">
      <head>
        <meta charset="utf-8" />
        <link rel="icon" href="data:," />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title + " | zudo-react"}</title>
      </head>
      <body>
        <main>
          <header>
            <a href="/">zudo-react</a>
            <span>{label}</span>
          </header>
          <h1>{title}</h1>
          {children}
        </main>
      </body>
    </html>
  );
}

export function Lesson({ slug, children }: { slug: string; children: Child }) {
  const index = lessons.findIndex((item) => item.slug === slug);
  const lesson = lessons[index];
  const prev = lessons[index - 1],
    next = lessons[index + 1];
  const path = "components/" + lesson.component + ".tsx";
  const source = sources[lesson.component];
  return (
    <Shell title={lesson.title} label={"EXAMPLE " + lesson.number}>
      <p>
        {lesson.intro} {lesson.action}
      </p>
      {children}
      <h2>ここに注目</h2>
      <p>{lesson.reason}</p>
      <footer>
        <a
          href={
            "https://github.com/Takazudo/zfb-example-zudo-react/blob/main/" +
            path
          }
        >
          {path}
        </a>
        <a href={"https://zfb.zudolab.dev/docs/zudo-react/" + lesson.doc + "/"}>
          公式ガイド ↗
        </a>
      </footer>
      <pre tabindex={0}>
        <code>{source}</code>
      </pre>
      {slug === "islands" ? (
        <>
          <a href="https://github.com/Takazudo/zfb-example-zudo-react/blob/main/pages/islands.tsx">
            pages/islands.tsx
          </a>
          <pre tabindex={0}>
            <code>{boundaries}</code>
          </pre>
        </>
      ) : null}
      <nav>
        <a href={prev?.href ?? "/"}>← {prev?.title ?? "一覧"}</a>
        <a href={next?.href ?? "/"}>{next?.title ?? "一覧"} →</a>
      </nav>
    </Shell>
  );
}
