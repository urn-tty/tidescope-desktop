# 🏗️ TideScope アーキテクチャドキュメント

## 全体構成

```
┌─────────────────────────────────────────────────────────┐
│                    TideScope Desktop                     │
│                  (Tauri Application)                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────┐      ┌──────────────────┐       │
│  │  React Frontend  │      │  Rust Backend    │       │
│  │  (UI Layer)      │◄────►│  (API Layer)     │       │
│  └──────────────────┘      └──────────────────┘       │
│         │                           │                   │
│         │                           │                   │
│         ▼                           ▼                   │
│  ┌──────────────────┐      ┌──────────────────┐       │
│  │  Google Maps API │      │ Open-Meteo API   │       │
│  │  (Map Display)   │      │ WorldTides API   │       │
│  └──────────────────┘      └──────────────────┘       │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## レイヤー別詳細

### 1. Tauri Layer（デスクトップ基盤）

**役割**: Web技術でデスクトップアプリを構築するためのフレームワーク

**特徴**:
- Rustで実装されたバックエンド
- Webviewによるフロントエンド表示
- 軽量（Electronより小さいバイナリサイズ）
- セキュア（APIキーをRust側で管理）

**主要設定ファイル**:
- `src-tauri/tauri.conf.json`: Tauriの設定
- `src-tauri/Cargo.toml`: Rustの依存関係

### 2. Backend Layer (Rust)

**ディレクトリ構造**:
```
src-tauri/
├── src/
│   ├── main.rs          # エントリーポイント
│   ├── lib.rs           # Tauri Commands定義
│   └── api/
│       ├── mod.rs       # APIモジュール
│       ├── weather.rs   # Open-Meteo API呼び出し
│       └── tide.rs      # WorldTides API呼び出し
```

**主要コマンド**:
1. `get_weather_data(lat, lon)`: 気象データ取得
2. `get_marine_data(lat, lon)`: 海洋データ取得
3. `get_tide_data(lat, lon)`: 潮汐データ取得

**データフロー**:
```
React Component
    ↓ invoke('get_weather_data', { lat, lon })
Tauri Bridge
    ↓
Rust Command Handler
    ↓ reqwest HTTP Request
External API (Open-Meteo)
    ↓ JSON Response
Rust Parser
    ↓ Serialize to JSON
React Component (データ受信)
```

### 3. Frontend Layer (React)

**ディレクトリ構造**:
```
src/
├── components/
│   ├── Map/
│   │   └── MapView.tsx          # Google Maps表示・地点選択
│   ├── Charts/
│   │   ├── TideChart.tsx        # 潮汐グラフ
│   │   ├── WindChart.tsx        # 風速グラフ
│   │   ├── WaveChart.tsx        # 波高グラフ
│   │   └── TempChart.tsx        # 気温グラフ
│   ├── Calendar/
│   │   └── CalendarView.tsx     # カレンダービュー
│   └── DataDashboard.tsx        # データ表示ダッシュボード
├── hooks/
│   └── useWeatherData.ts        # データ取得フック
├── stores/
│   └── locationStore.ts         # Zustand状態管理
├── types/
│   └── index.ts                 # TypeScript型定義
├── App.tsx                      # メインコンポーネント
└── main.tsx                     # エントリーポイント
```

**状態管理 (Zustand)**:
```typescript
interface LocationStore {
  selectedLocation: Location | null;    // 選択中の地点
  data: CombinedData | null;           // 取得したデータ
  loading: boolean;                     // ローディング状態
  error: string | null;                 // エラーメッセージ
  viewMode: 'map' | 'calendar';        // 表示モード
  dataView: 'tide' | 'wind' | 'wave' | 'temperature'; // データビュー
  favorites: Location[];                // お気に入り地点
}
```

**コンポーネント設計**:

1. **MapView**
   - Google Maps JavaScript APIを使用
   - ユーザーのクリックで地点を選択
   - 選択地点にマーカーを表示

2. **DataDashboard**
   - タブ切り替えで各種データを表示
   - グラフコンポーネントを統合

3. **Chart Components**
   - Rechartsライブラリを使用
   - 時系列データを可視化
   - レスポンシブデザイン

4. **CalendarView**
   - react-calendarを使用
   - 日付選択でデータ取得
   - 釣行適性スコアを算出

### 4. External APIs

#### Open-Meteo API（無料・APIキー不要）

**Weather API**:
```
GET https://api.open-meteo.com/v1/forecast
パラメータ:
- latitude, longitude
- hourly=temperature_2m,wind_speed_10m,wind_direction_10m
```

**Marine API**:
```
GET https://marine-api.open-meteo.com/v1/marine
パラメータ:
- latitude, longitude
- hourly=wave_height,wave_direction,wave_period,wind_wave_height,swell_wave_height
```

#### WorldTides API（無料枠：3000リクエスト/月）

```
GET https://www.worldtides.info/api/v3
パラメータ:
- lat, lon
- start, length
- key (APIキー)
```

**フォールバック**:
APIキーが設定されていない場合、モックデータを生成して返す。

## データフロー例

### マップビューでの地点選択

```
1. ユーザーがマップをクリック
   ↓
2. MapView.tsx: クリックイベント発火
   ↓
3. 座標 (lat, lon) を取得
   ↓
4. useLocationStore: setSelectedLocation()
   ↓
5. useWeatherData: fetchAllData()
   ↓
6. Promise.all で3つのAPI並列呼び出し
   - invoke('get_weather_data')
   - invoke('get_marine_data')
   - invoke('get_tide_data')
   ↓
7. Rust側でHTTPリクエスト
   ↓
8. 各APIからレスポンス受信
   ↓
9. Rustでパース・シリアライズ
   ↓
10. ReactでJSON受信
   ↓
11. useLocationStore: setData()
   ↓
12. DataDashboard: データを表示
```

## セキュリティ設計

### APIキー管理

1. **環境変数での管理**
   - `.env`ファイルに保存（Gitignore対象）
   - ビルド時に環境変数として埋め込み

2. **フロントエンドからの隔離**
   - WorldTides APIキーはRust側のみで保持
   - React側からは直接アクセス不可

3. **Tauri Commands経由でのアクセス**
   - すべてのAPI呼び出しはRust経由
   - フロントエンドはコマンドを呼び出すのみ

### データ検証

- Rust側でレスポンスを厳密に型チェック
- 不正なデータはエラーとして返す

## パフォーマンス最適化

### 実装済み

1. **並列API呼び出し**
   - Promise.allで複数APIを同時実行

2. **グラフの最適化**
   - 24時間分のデータのみ表示（フィルタリング）
   - ResponsiveContainerでレスポンシブ対応

### 今後の最適化案

1. **キャッシング**
   - LocalStorageにデータを保存
   - 同じ地点の再取得を回避

2. **遅延読み込み**
   - React.lazyでコンポーネント分割
   - 使用時にのみロード

3. **データ圧縮**
   - 不要なデータポイントを削減
   - 時間解像度の調整

## 拡張性

### Phase 2（機能拡張）実装予定

1. **お気に入り地点**
   - SQLiteでローカル保存
   - Tauri Commandで永続化

2. **複数地点比較**
   - 画面分割で並列表示
   - データの差分可視化

3. **データエクスポート**
   - CSV/JSONでのエクスポート
   - グラフの画像保存

### Phase 3（商用化準備）実装予定

1. **ユーザー認証**
   - Firebase Authenticationなど
   - クラウドでのデータ同期

2. **釣果メモ機能**
   - 日付・地点と紐づけて記録
   - 画像の添付

3. **通知機能**
   - 好条件の日をアラート
   - OS通知との連携

## トラブルシューティング

### ビルドエラー

**症状**: TypeScriptのエラー
**解決**: `npm run build`でエラーを確認し、型定義を修正

**症状**: Rustのコンパイルエラー
**解決**: `cargo clean`してから再ビルド

### ランタイムエラー

**症状**: マップが表示されない
**原因**: Google Maps APIキーが未設定
**解決**: `.env`ファイルを確認

**症状**: データが取得できない
**原因**: ネットワークエラーまたはAPI制限
**解決**: ブラウザの開発者ツールでネットワークログを確認

## 関連ドキュメント

- [README.md](./README.md): プロジェクト概要と使い方
- [SETUP.md](./SETUP.md): セットアップ手順
- [Tauri公式ドキュメント](https://tauri.app/)
- [Open-Meteo API Docs](https://open-meteo.com/en/docs)
- [WorldTides API Docs](https://www.worldtides.info/apidocs)

---

Last Updated: 2026-01-14
