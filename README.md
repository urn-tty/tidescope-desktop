# 🌊 TideScope Desktop

マリン・釣り向けの気象・潮汐可視化デスクトップアプリケーション

## 📋 概要

TideScope は、釣りやマリンスポーツを楽しむ方のための、気象・潮汐データを視覚化するデスクトップアプリです。

### 主な機能

- **🗺️ マップビュー**: Google Maps で任意の地点をクリックし、即座にその地点の気象・潮汐データを確認
- **📅 カレンダービュー**: 日付を選択して計画的に釣行日を検討
- **📊 データ可視化**:
  - 🌊 潮汐（満潮・干潮のタイミングと潮位）
  - 💨 風速・風向
  - 🌊 波高（総波高・風浪・うねり）
  - 🌡️ 気温
- **🎣 釣行適性スコア**: 風速、波高、潮汐の動きから総合的に評価

## 🛠️ 技術スタック

- **デスクトップフレームワーク**: Tauri v2 (Rust + Web)
- **フロントエンド**: React 18 + TypeScript + Vite
- **状態管理**: Zustand
- **マップ**: Leaflet + OpenStreetMap（完全無料、API キー不要）
- **グラフ**: Recharts
- **データソース**:
  - Open-Meteo API（気象・海洋データ）- 無料・API キー不要
  - WorldTides API（潮汐データ）- 無料枠あり

## 🚀 セットアップ

### 必要な環境

- Node.js v22.12 以上（推奨: v22.22.0）
- Rust（Tauri のビルドに必要）
- npm v11 以上
- Volta（Node.js バージョン管理ツール、推奨）

### Rust のインストール

```bash
# macOS / Linux
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Windows
# https://www.rust-lang.org/tools/install からインストーラーをダウンロード
```

### プロジェクトのセットアップ

1. **Node.js のバージョン確認**

このプロジェクトは Volta で Node.js バージョンを管理しています。

```bash
# Voltaをインストール（未インストールの場合）
curl https://get.volta.sh | bash

# ターミナルを再起動するか、以下を実行
source ~/.zshrc  # または source ~/.bashrc

# プロジェクトディレクトリに移動すると自動的に正しいバージョンが使用されます
cd tidescope-desktop
node --version  # v22.22.0 と表示されるはず
```

2. **依存関係のインストール**

```bash
npm install
```

2. **環境変数の設定**

`.env.example`を`.env`にコピーして、Google Maps API キーを設定してください。

```bash
cp .env.example .env
```

`.env`ファイルを編集：

```env
# Google Maps API Key（必須）
VITE_GOOGLE_MAPS_API_KEY=あなたのAPIキー

# WorldTides API Key（オプション - 未設定時はモックデータを使用）
WORLDTIDES_API_KEY=
```

#### Google Maps API キーの取得方法

1. [Google Cloud Console](https://console.cloud.google.com/)にアクセス
2. プロジェクトを作成
3. 「API とサービス」→「ライブラリ」から「Maps JavaScript API」を有効化
4. 「認証情報」から API キーを作成
5. API キーの制限を設定（推奨）

#### WorldTides API キーの取得方法（オプション）

1. [WorldTides](https://www.worldtides.info/)にアクセス
2. アカウントを作成（無料プランは月 3000 リクエスト）
3. API キーを取得
4. `.env`ファイルに設定

**注**: WorldTides API キーを設定しない場合、デモ用のモックデータが使用されます。

### 開発サーバーの起動

**重要**: Volta のセットアップ後は、**新しいターミナルウィンドウ**を開いて実行してください。

```bash
cd tidescope-desktop
npm run tauri dev
```

アプリケーションが起動し、開発用ウィンドウが表示されます。

**トラブルシューティング**:

- `Node.js 20.11.1`というエラーが出る場合は、ターミナルを完全に再起動してください
- `node --version`で`v22.22.0`が表示されることを確認してください

### ビルド

```bash
npm run tauri build
```

ビルドされたアプリケーションは`src-tauri/target/release/bundle/`に生成されます。

- **macOS**: `.dmg`ファイル
- **Windows**: `.msi`ファイル

## 📖 使い方

### マップビュー

1. アプリを起動すると、デフォルトで東京湾周辺のマップが表示されます
2. マップ上の任意の地点をクリック
3. 右側のパネルに、選択地点の 24 時間分のデータが表示されます
4. タブを切り替えて、潮汐・風・波・気温のデータを確認できます

### カレンダービュー

1. ヘッダーの「📅 カレンダービュー」ボタンをクリック
2. カレンダーから日付を選択
3. その日のデータと釣行適性スコアが表示されます

### データの見方

- **潮汐グラフ**: 時間軸に沿った潮位の変化。満潮・干潮のタイミングが縦線で表示
- **風速グラフ**: 風速の時間変化。平均・最大風速を確認可能
- **波高グラフ**: 総波高、風浪、うねりの 3 つを表示
- **気温グラフ**: 時間ごとの気温変化

## 🎯 今後の拡張予定

- [ ] お気に入り地点の保存
- [ ] 複数地点の比較表示
- [ ] 釣果メモ機能
- [ ] データのエクスポート
- [ ] 通知機能（好条件の日をアラート）
- [ ] ユーザー認証とクラウド同期

## 📝 ライセンス

MIT License

## 🤝 コントリビューション

プルリクエストを歓迎します！バグ報告や機能提案は、Issue にてお願いします。

## 🙏 クレジット

- 気象データ: [Open-Meteo](https://open-meteo.com/)
- 潮汐データ: [WorldTides](https://www.worldtides.info/)
- マップ: [Google Maps](https://maps.google.com/)

---

Happy Fishing! 🎣
