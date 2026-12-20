# ZFB zudo-react examples

React や JSX に慣れた人が、静的 HTML に小さな操作領域を加える方法を試せる教材です。各ページは単独で開けます。

## 手元で動かす

Node.js 26.13.1 と pnpm 12.26.0 を使います。どちらも `mise.toml` に固定しています。Cloudflare Workers Builds 向けに `.node-version` も同じ Node.js を指します。公開版の @takazudo/zfb と @takazudo/zfb-runtime はどちらも 10.0.1 です。クラウドの認証情報は不要です。

```sh
mise install
pnpm install --frozen-lockfile
pnpm dev
```

表示された URL（既定は http://localhost:4321/ ）を開きます。開発サーバーを Ctrl+C で終了してから、次の手順で静的出力を確認します。

```sh
pnpm typecheck
pnpm build
pnpm preview
```

typecheck は zfb check を実行します。ビルド後は dist/ 全体をサイトのルートに置けます。各ディレクトリの index.html を返す HTTP サーバーを使ってください。zfb 10 では静的出力のファイル名がデコード済み UTF-8 パスになります。この教材のルートは ASCII なので、出力パスはこれまでと同じです。

## 学ぶ順序

01〜05 では値と DOM のつながり、06〜07 では小さなアプリへの応用、08〜10 では処理の寿命と Island の境界を扱います。まず操作の結果を予想し、試した後にページ内のコードを読んでみてください。

|ページ|試すこと|実装|
|---|---|---|
|[01 /counter/](http://localhost:4321/counter/)|押すと、どちらが変わる？|[Counter](components/Counter.tsx)|
|[02 /computed/](http://localhost:4321/computed/)|数量と単価から合計を求める|[Calculator](components/Calculator.tsx)|
|[03 /show/](http://localhost:4321/show/)|一時メモを開く|[Details](components/Details.tsx)|
|[04 /todos/](http://localhost:4321/todos/)|並べ替えても残るチェック|[Todos](components/Todos.tsx)|
|[05 /forms/](http://localhost:4321/forms/)|入力と表示を同期する|[Profile](components/Profile.tsx)|
|[06 /search/](http://localhost:4321/search/)|本を絞り込む|[Search](components/Search.tsx)|
|[07 /cart/](http://localhost:4321/cart/)|商品ごとの数量をまとめる|[Cart](components/Cart.tsx)|
|[08 /timer/](http://localhost:4321/timer/)|時計を止めて片付ける|[Timer](components/Timer.tsx)|
|[09 /error/](http://localhost:4321/error/)|一部だけ失敗から戻す|[Recovery](components/Recovery.tsx)|
|[10 /islands/](http://localhost:4321/islands/)|二つの投票箱を動かす|[Vote](components/Vote.tsx)|

## コードの読み方

[一覧](pages/index.tsx)から [Counter のページ](pages/counter.tsx) に進むと、SDK の Island が操作領域を囲んでいます。ページはビルド時に HTML を生成し、ブラウザは when="load" の領域を起動します。各ページから直接読み込むコンポーネントには "use client" を付けます。[二つの Island](pages/islands.tsx) は同じ関数から独立した状態を作る例です。

- セットアップはインスタンスごとに一度です。JSX に {count} を渡すと値を追跡します。セットアップ時の {count.value} は初期値のままです。computed の中で .value を読む場合は依存関係が記録されます。
- React の onClick は on:click に、className、charSet、tabIndex は HTML と同じ class、charset、tabindex に置き換えます。
- 入力は modelValue、チェックボックスは modelChecked で signal と同期します。
- [共通レイアウト](components/Shell.tsx) は ?raw で実装ファイルを取り込みます。掲載用コードを別に更新する必要はありません。[教材データ](components/lessons.ts) に説明と順序があります。

詳しくは [公式ガイド](https://zfb.zudolab.dev/docs/zudo-react/) を参照してください。

見た目は `styles/global.css` の authored CSS です。`zfb.config.json` で zudo-wind を無効にしています。この教材は zudo-react の操作を扱うので、ユーティリティクラスへの移行はしていません。

## ブラウザテスト

ビルド後に次を実行します。Ubuntu 24.04 の CI ではインストール時に --with-deps も指定します。

```sh
pnpm exec playwright install chromium
pnpm test
```

Playwright が 127.0.0.1 のポート 4377 にプレビューを起動します。既存の Chromium を使うときは PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH に実行ファイルの絶対パスを指定できます。

390、639、640、1440 px でナビゲーション、表示コードの一致、操作、フォーカス、タイマーの解除、例外からの復旧、JavaScript 無効時の HTML を検証します。ブラウザの警告・エラーは失敗として扱います。09 で期待する失敗は画面内の指定したメッセージだけです。画面の画像は test-results/ に生成されます。

## Cloudflare Workers への公開

公開先: https://zfb-example-zudo-react.zudolab.dev/

Cloudflare Workers Builds は、このリポジトリの `main` だけを公開対象にします。Node.js 26.13.1（`.node-version`。Workers Builds は `.nvmrc` か `.node-version` を読みます）と pnpm 12.26.0（package.json の packageManager）を使い、ルートで `pnpm install --frozen-lockfile && pnpm build` を実行した後、`cd deploy && npm exec --yes --package=cf@1.1.0 -- cf deploy ../dist` で静的ファイルを配信します。Worker スクリプトやシークレットは不要です。

Cloudflare を使わずに動かす開発・プレビュー手順は変わりません。GitHub Actions は同じ `dist/` に対する `cf deploy ../dist --dry-run` で配信用の構成を認証情報なしで確認し、公開は行いません。
