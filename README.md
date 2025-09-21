# 💖 家計簿アプリ（ブラウザ版） 💖

## 概要
- カテゴリ別に予算と支出を管理できる家計簿
- 食費・交通・娯楽・その他のカテゴリに対応
- 支出の合計と残金を自動計算
- 残金をグラフで視覚化
- localStorage対応でページを閉じてもデータを保持
- かわいいパステルカラー＆丸棒グラフ

## 使い方
1. `index.html` をブラウザで開く
2. 予算と支出金額・日付を入力
3. 「追加」ボタンで反映
4. 残金がグラフで表示されます
5. ページを閉じてもデータは保存されます

## ファイル構成
- `index.html` → メインHTML
- `style.css` → デザイン用
- `script.js` → JS（計算・グラフ・localStorage対応）

## デモ
![スクリーンショット](screenshot.png)  <!-- スクショ画像をリポジトリに追加するとOK -->

## 使用ライブラリ
- [Chart.js](https://www.chartjs.org/)
- [Google Fonts: Baloo 2](https://fonts.google.com/specimen/Baloo+2)

---

## GitHub Pagesで公開
1. リポジトリのSettings → Pages
2. ブランチ：main、フォルダ：/ (root) を選択
3. URLが表示されます → そのままブラウザで公開可能
