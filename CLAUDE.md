# TORIHADA研修用LP — プロジェクトガイド

## プロジェクト概要

TORIHADA社の研修用ランディングページ。
純粋なHTML/CSS/JavaScriptで構築する静的サイト。

## 技術スタック

- **HTML/CSS/JavaScript**（フレームワーク・ビルドツールなし）
- **デプロイ先**: Cloudflare Pages

## ディレクトリ構成（想定）

```
training-exercise/
├── CLAUDE.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    └── images/
```

## コーディングルール

### コメント
- **日本語コメント必須**。HTMLのセクション区切り、CSSのブロック、JS関数にはすべて日本語でコメントを書く。

```html
<!-- ヘッダーセクション -->
```

```css
/* ===========================
   ナビゲーション
=========================== */
```

```js
// フォームバリデーション処理
```

### レスポンシブ対応
- **モバイルファースト**で実装する。
- ブレークポイント基準:
  - スマートフォン: `max-width: 767px`
  - タブレット: `768px〜1024px`
  - デスクトップ: `1025px〜`
- `viewport` metaタグを必ず含める。

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### HTML
- セマンティックなタグを使う（`<header>`, `<main>`, `<section>`, `<footer>` など）。
- 画像には `alt` 属性を必ず付ける。
- 文字コードは `UTF-8`。

### CSS
- グローバルリセットは `* { box-sizing: border-box; }` を先頭に置く。
- カラー・フォントなどの定数は CSS カスタムプロパティ（変数）で管理する。

```css
:root {
  --color-primary: #e94343;
  --font-base: 'Noto Sans JP', sans-serif;
}
```

### JavaScript
- `'use strict';` を先頭に記述する。
- `var` は使わず `const` / `let` を使う。
- DOM操作は `DOMContentLoaded` 以降に行う。

## 環境変数・秘匿情報

- `.env` ファイルは使用しない（静的サイトのため不要）。
- APIキーなど秘匿情報をソースコードに直接書かない。

## デプロイ

Cloudflare Pages へ直接デプロイ。ビルドコマンドは不要（静的ファイルをそのまま配信）。

- **本番ブランチ**: `main`
- **ビルドコマンド**: なし
- **公開ディレクトリ**: `/`（ルート）
