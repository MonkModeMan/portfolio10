# Portfolio10 - スマホアプリ学習ログ

`portfolio10` は、スマホアプリ開発の最初のポートフォリオとして作る小さな学習ログアプリです。
チェックリストをタップして進捗を更新し、メモ欄に学んだことを残せます。

## スクリーンショット

![Portfolio10 app screenshot](./screenshot/app-home.png)

この画像はPCブラウザのExpo Web表示をスマホ幅にして撮影したものです。実機で動かしたあと、Android端末やエミュレータで撮った画像を同じ `screenshot/app-home.png` に置き換えることもできます。

## このアプリで使う技術

| 分類 | 採用 | 理由 |
| --- | --- | --- |
| 使用言語 | JavaScript | 最初に覚える文法量が比較的少なく、React Nativeの学習に入りやすい |
| UIフレームワーク | React Native | iOS/Android向けのスマホ画面をReactの考え方で作れる |
| 開発ツール | Expo | Windowsでも始めやすく、Android実機での確認が簡単 |
| 実行環境 | Node.js / npm | JavaScriptのパッケージ管理と開発サーバー起動に使う |
| エディタ | VS Codeなど | ファイル編集、検索、ターミナル操作をまとめやすい |

## WindowsでiPhoneアプリは無理なのか

完全に無理ではありません。ただし、Windowsだけで `npx expo run:ios` のようにiOSアプリをローカルビルドすることはできません。iOSのローカルビルドにはMacとXcodeが必要です。

一方で、ExpoのEAS Buildを使うと、Android/iOSのインストール用バイナリをクラウドで作れます。最初の学習段階では、Windows PCではAndroid向けに動かしながら作り、慣れてきたらiOS対応や公開方法を調べる進め方が現実的です。

参考:

- [Expo - Start developing](https://docs.expo.dev/get-started/start-developing/)
- [Expo - EAS Build](https://docs.expo.dev/build/)
- [Expo CLI](https://docs.expo.dev/more/expo-cli/)

## アプリの機能

- 学習項目のチェックリストを表示する
- タップで完了/未完了を切り替える
- 完了数から進捗率を計算する
- メモ欄に学習記録を書ける
- 1画面だけのシンプルな構成にして、コードを読み返しやすくする

## ファイル構成

```text
portfolio10/
├─ App.js                    # アプリ本体。画面、状態管理、スタイルをまとめている
├─ app.json                  # Expoアプリの設定
├─ babel.config.js           # Expo用のJavaScript変換設定
├─ metro.config.js           # Expo標準のMetro Bundler設定
├─ package.json              # 使用ライブラリと起動コマンド
├─ README.md                 # この説明書
├─ docs/
│  └─ スマホアプリ_ポートフォリオ.txt
└─ screenshot/
   └─ app-home.png           # README掲載用のスクリーンショット
```

## 初回セットアップ

Node.jsが入っている前提です。Expo SDK 55 / React Native 0.83系では、Node.js `20.19.4` 以上が推奨されます。  
今のPCのNode.jsが古い場合は、Node.js公式サイトからLTS版を入れ直してから進めると安全です。

ターミナルでこのフォルダに移動してから実行します。

```powershell
cd C:\dev\codex\portfolio10
npm install
```

PowerShellで `npm.ps1 を読み込むことができません` と表示される場合は、次のように `.cmd` 付きで実行します。

```powershell
npm.cmd install
```

Android実機で確認する場合は、スマホにExpo系の開発用アプリを入れ、PCとスマホを同じWi-Fiに接続します。

## 起動方法

```powershell
npm run start
```

PowerShellの実行ポリシーで止まる場合は、こちらを使います。

```powershell
npm.cmd run start
```

表示されたQRコードをAndroid端末で読み取ると、端末上でアプリを確認できます。Android Studioのエミュレータを使う場合は、エミュレータを起動してから次を実行します。

```powershell
npm run android
```

ブラウザで簡易確認したい場合は次を使います。

```powershell
npm run web
```

## 最初に読むコード

### `App.js`

このファイルがアプリの中心です。

- `INITIAL_TASKS`: 画面に表示する学習チェックリストの元データ
- `useState`: チェック済みIDとメモ内容を保存する仕組み
- `toggleTask`: タップした項目を完了/未完了に切り替える関数
- `StyleSheet.create`: React Nativeの見た目を定義する場所

Web制作のHTML/CSSと比べるなら、React Nativeでは次のように考えます。

| Web | React Native |
| --- | --- |
| `div` | `View` |
| `p` / `span` | `Text` |
| `input` / `textarea` | `TextInput` |
| `button` | `TouchableOpacity` |
| CSSファイル | `StyleSheet.create` |

## 学習ポイント

### 1. コンポーネント

React Nativeでは画面の部品をコンポーネントとして組み立てます。このアプリでは、`View`、`Text`、`TextInput`、`TouchableOpacity` などを使っています。

### 2. 状態管理

チェック状態やメモの内容は `useState` で管理しています。ユーザーが操作すると状態が変わり、画面が自動で更新されます。

### 3. 配列の表示

`INITIAL_TASKS.map(...)` で、学習項目の配列からチェックリストを作っています。実務でも、APIから取得したデータ一覧を表示するときによく使う考え方です。

### 4. スタイル

React NativeのスタイルはCSSに似ていますが、プロパティ名はJavaScriptの書き方になります。例: `background-color` ではなく `backgroundColor`。

## 次に追加するとよい機能

1. メモを端末に保存する
2. 学習項目を自分で追加できるようにする
3. 日付ごとに学習ログを残す
4. スクリーンショットをREADMEに追加する
5. Android用APKを作成する

## ポートフォリオとして説明できること

このアプリは小さいですが、次の内容を説明できます。

- Windows環境でExpoを使ってスマホアプリを開発した
- React Nativeの基本コンポーネントで画面を作った
- `useState` を使ってユーザー操作に応じた画面更新を実装した
- READMEに技術選定、起動方法、学習ポイントを整理した
- スクリーンショットを添えて成果物として見せられる形にした

## よくあるエラー

### `npm` が見つからない

Node.jsをインストールし直し、インストール後にターミナルを開き直します。

### QRコードで接続できない

PCとスマホが同じWi-Fiに接続されているか確認します。会社や学校のネットワークでは端末同士の通信が制限されることがあります。

### Androidエミュレータが起動しない

Android Studioでエミュレータを作成し、先にエミュレータを起動してから `npm run android` を実行します。

## 開発メモ

最初の目標は「完璧なアプリ」ではなく、「自分で起動し、少し編集し、READMEに説明できる状態」です。  
この小さなアプリを土台にして、機能を1つずつ増やすと学習しやすくなります。
