# 🔧 TideScope セットアップガイド

このガイドでは、TideScope の開発環境のセットアップから実行までの手順を詳しく説明します。

## 📋 目次

1. [前提条件](#前提条件)
2. [Rust のインストール](#rustのインストール)
3. [プロジェクトのクローン](#プロジェクトのクローン)
4. [依存関係のインストール](#依存関係のインストール)
5. [API キーの設定](#apiキーの設定)
6. [開発サーバーの起動](#開発サーバーの起動)
7. [ビルド](#ビルド)
8. [トラブルシューティング](#トラブルシューティング)

## 前提条件

以下のソフトウェアがインストールされている必要があります：

- **Node.js**: v22.12 以上（推奨: v22.22.0）
- **npm**: v11 以上
- **Rust**: 最新版（Tauri のビルドに必要）
- **Volta**: Node.js バージョン管理ツール（推奨）

### Node.js のバージョン確認

```bash
node --version  # v22.12以上
npm --version   # v11以上
```

### Volta のインストール（推奨）

このプロジェクトは Volta を使用して Node.js のバージョンを管理しています。

```bash
# macOS / Linux
curl https://get.volta.sh | bash

# インストール後、ターミナルを再起動するか以下を実行
source ~/.zshrc  # zshの場合
source ~/.bashrc # bashの場合
```

Volta をインストールすると、プロジェクトディレクトリに入るだけで自動的に適切な Node.js バージョンが使用されます。

**Volta なしの場合**: [Node.js 公式サイト](https://nodejs.org/)から v22.12 以上をダウンロードしてください。

## Rust のインストール

### macOS / Linux

ターミナルで以下のコマンドを実行：

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

インストール後、以下のコマンドでパスを通します：

```bash
source $HOME/.cargo/env
```

### Windows

1. [Rust 公式サイト](https://www.rust-lang.org/tools/install)にアクセス
2. `rustup-init.exe`をダウンロード
3. ダウンロードしたファイルを実行し、指示に従ってインストール

### Rust のバージョン確認

```bash
rustc --version
cargo --version
```

## プロジェクトのクローン

```bash
git clone <リポジトリURL>
cd tidescope-desktop
```

## 依存関係のインストール

### Node.js 依存関係

```bash
npm install
```

これにより、以下のパッケージがインストールされます：

- React
- TypeScript
- Vite
- Tauri
- Recharts（グラフライブラリ）
- Zustand（状態管理）
- Google Maps API Loader
- react-calendar
- date-fns

### Rust 依存関係

Rust 側の依存関係は、初回の`npm run tauri dev`実行時に自動的にダウンロード・ビルドされます。

## API キーの設定

### 1. 環境変数ファイルの作成

```bash
cp .env.example .env
```

### 2. Google Maps API キーの取得と設定

#### API キーの取得手順

1. **Google Cloud Console にアクセス**

   - [https://console.cloud.google.com/](https://console.cloud.google.com/)にアクセス
   - Google アカウントでログイン

2. **プロジェクトの作成**

   - 「プロジェクトの選択」→「新しいプロジェクト」
   - プロジェクト名を入力（例: TideScope）
   - 「作成」をクリック

3. **Maps JavaScript API の有効化**

   - 左メニューから「API とサービス」→「ライブラリ」
   - 検索ボックスに「Maps JavaScript API」と入力
   - 「Maps JavaScript API」をクリック
   - 「有効にする」をクリック

4. **API キーの作成**

   - 左メニューから「API とサービス」→「認証情報」
   - 「認証情報を作成」→「API キー」
   - API キーが生成されるのでコピー

5. **API キーの制限設定（推奨）**

   - 生成された API キーの「編集」をクリック
   - 「アプリケーションの制限」セクション：
     - 「HTTP リファラー」を選択
     - ウェブサイトの制限を追加（開発時は`http://localhost:*`）
   - 「API の制限」セクション：
     - 「キーを制限」を選択
     - 「Maps JavaScript API」のみを選択
   - 「保存」をクリック

6. **.env ファイルに設定**

```env
VITE_GOOGLE_MAPS_API_KEY=あなたのAPIキーをここに貼り付け
```

### 3. WorldTides API キーの設定（オプション）

WorldTides API キーは**オプション**です。設定しない場合、デモ用のモックデータが使用されます。

#### API キーの取得手順（実際の潮汐データを使いたい場合）

1. [WorldTides](https://www.worldtides.info/)にアクセス
2. 「Sign Up」からアカウントを作成
3. 無料プランを選択（月 3000 リクエストまで）
4. ダッシュボードから API キーを取得
5. `.env`ファイルに追加：

```env
WORLDTIDES_API_KEY=あなたのWorldTides APIキー
```

**注**: API キーを設定しない場合でも、アプリは正常に動作します（モックデータを使用）。

## 開発サーバーの起動

**重要**: Volta をインストールした場合、**新しいターミナルウィンドウ**を開いて実行してください。

```bash
cd tidescope-desktop

# Node.jsバージョンを確認（v22.22.0が表示されるはず）
node --version

# 開発サーバーを起動
npm run tauri dev
```

初回起動時は、Rust の依存関係のダウンロードとビルドに時間がかかる場合があります（5〜10 分程度）。

起動に成功すると、アプリケーションウィンドウが表示されます。

### トラブルシューティング

**症状**: `You are using Node.js 20.11.1. Vite requires Node.js version 20.19+ or 22.12+` というエラーが出る

**原因**: 現在のターミナルセッションが古い Node.js バージョンを参照している

**解決方法**:

1. ターミナルを完全に閉じて、新しいターミナルウィンドウを開く
2. プロジェクトディレクトリに移動: `cd tidescope-desktop`
3. バージョン確認: `node --version` → `v22.22.0`が表示されるはず
4. 再実行: `npm run tauri dev`

### 開発時のホットリロード

- フロントエンド（React）のコードを変更すると、自動的にリロードされます
- Rust のコードを変更した場合は、一度アプリを閉じて再度`npm run tauri dev`を実行してください

## ビルド

### 開発ビルド

```bash
npm run tauri build
```

### リリースビルド（最適化あり）

```bash
npm run tauri build --release
```

ビルドされたファイルは以下に生成されます：

- **macOS**: `src-tauri/target/release/bundle/macos/TideScope.app`、`.dmg`
- **Windows**: `src-tauri/target/release/bundle/msi/TideScope_xxx.msi`
- **Linux**: `src-tauri/target/release/bundle/appimage/TideScope_xxx.AppImage`

## トラブルシューティング

### 問題: npm install でエラーが発生する

**解決方法:**

```bash
# npmのキャッシュをクリア
npm cache clean --force

# node_modulesを削除して再インストール
rm -rf node_modules package-lock.json
npm install
```

### 問題: Rust のビルドでエラーが発生する

**解決方法:**

```bash
# Rustを最新版に更新
rustup update

# Cargoのキャッシュをクリア
cd src-tauri
cargo clean
cd ..

# 再度ビルド
npm run tauri dev
```

### 問題: Google Maps が表示されない

**考えられる原因:**

1. API キーが正しく設定されていない
2. Maps JavaScript API が有効化されていない
3. API キーの制限設定が厳しすぎる

**解決方法:**

1. `.env`ファイルを確認
2. Google Cloud Console で「Maps JavaScript API」が有効になっているか確認
3. API キーの制限を一時的に解除して試す

### 問題: データが取得できない

**考えられる原因:**

1. インターネット接続の問題
2. API のレート制限
3. API が一時的にダウンしている

**解決方法:**

1. インターネット接続を確認
2. WorldTides API キーを設定していない場合は、モックデータが使用されます（正常な動作）
3. Open-Meteo API は無料で制限がほぼないため、問題が発生することは稀です

### 問題: macOS で「開発元が未確認のため開けません」と表示される

**解決方法:**

```bash
# ビルド後のアプリに対して実行
xattr -cr src-tauri/target/release/bundle/macos/TideScope.app
```

または、「システム環境設定」→「セキュリティとプライバシー」から「このまま開く」をクリック。

### 問題: Windows でビルドエラーが発生する

**解決方法:**

Windows 向けのビルドには、Visual Studio Build Tools が必要です：

1. [Visual Studio Build Tools](https://visualstudio.microsoft.com/downloads/)をダウンロード
2. 「C++ Build Tools」をインストール
3. PC を再起動
4. 再度ビルド

## さらなるヘルプ

上記の方法で解決しない場合は、以下をご確認ください：

- [Tauri 公式ドキュメント](https://tauri.app/start/)
- [プロジェクトの Issue](リポジトリのIssueページURL)

---

セットアップが完了したら、[README.md](./README.md)の「使い方」セクションをご覧ください。

Happy Coding! 🚀
