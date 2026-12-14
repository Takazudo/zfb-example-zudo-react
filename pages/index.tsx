import { Shell } from "../components/Shell";
import { lessons } from "../components/lessons";

export default function Index() {
  return (
    <Shell title="zudo-react を試す" label="10 EXAMPLES">
      <p>
        まずは数字の変化を比べましょう。各ページで実際に操作してから、その下のソースを読めます。
      </p>
      <ol>
        {lessons.map((item) => (
          <li>
            <a href={item.href}>
              <span>{item.number}</span>
              <div>
                <strong>{item.title}</strong>
                <small>{item.intro}</small>
              </div>
            </a>
          </li>
        ))}
      </ol>
      <h2>JSX の書き方</h2>
      <p>
        React の className、charSet、tabIndex にあたる属性は、HTML と同じ
        class、charset、tabindex です。クリックは onClick の代わりに on:click
        を使います。
      </p>
    </Shell>
  );
}
