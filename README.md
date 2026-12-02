# habilis（ハビリス）トップページ

## VS Codeでの開き方
1. このフォルダ（habilis-site）を VS Code の「ファイル → フォルダーを開く」で開く
2. 右下に「おすすめの拡張機能（Live Server）」が出たら「インストール」
3. index.html を右クリック →「Open with Live Server」
   → ブラウザで表示され、保存するたびに自動で更新されます

## ファイル構成
- index.html … 文章と並び
- css/style.css … 見た目（スマホ → 768px〜タブレット → 1080px〜PC の順に書いています）
- js/main.js … 動き（お知らせ欄・メニュー・開閉・ふわっと表示）
- images/ … 画像（WebP）。まだ無い画像は images/placeholder/ の灰色の仮画像が自動で表示される

## 差し替えが必要な箇所（VS Codeの検索 Ctrl/Cmd+Shift+F で探せます）
| 検索する文字 | 内容 |
|---|---|
| `#line` | LINEの友だち追加リンク（5か所） |
| `TODO` | 院長確認待ちの文章・写真、公開時に消す noindex |
| `.webp` | 画像のファイル名。一覧と書き出しサイズは「画像書き出しリスト.md」 |
| `bg-wc` | 水彩の背景（css/style.css の .bg-wc に画像を指定） |
| `--line-bg` | LINEボタンの仮の色 |

## お知らせ欄（臨時休診など）
js/main.js の先頭にある `NOTICES` に書くと表示されます。空なら何も出ません。
例：`{ date: '2026年12月28日', text: '12月29日〜1月3日は休診です。' }`
