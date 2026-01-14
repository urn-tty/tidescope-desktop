# 🌐 TideScope API エンドポイント詳細

このドキュメントでは、TideScopeが使用する外部APIのエンドポイント、パラメータ、レスポンス例を詳しく説明します。

## 📋 目次

1. [Open-Meteo Weather API](#open-meteo-weather-api)
2. [Open-Meteo Marine API](#open-meteo-marine-api)
3. [WorldTides API](#worldtides-api)
4. [エラーハンドリング](#エラーハンドリング)

---

## Open-Meteo Weather API

### 概要

無料で使用できる気象予報API。APIキー不要。

**公式ドキュメント**: https://open-meteo.com/en/docs

### エンドポイント

```
GET https://api.open-meteo.com/v1/forecast
```

### パラメータ

| パラメータ | 型 | 必須 | 説明 |
|----------|-----|------|------|
| `latitude` | float | ✅ | 緯度（-90〜90） |
| `longitude` | float | ✅ | 経度（-180〜180） |
| `hourly` | string | ✅ | 取得する気象データ（カンマ区切り） |
| `forecast_days` | integer | ❌ | 予報日数（デフォルト: 7） |
| `timezone` | string | ❌ | タイムゾーン（デフォルト: GMT） |

### TideScopeでの使用例

```
https://api.open-meteo.com/v1/forecast?latitude=35.6895&longitude=139.6917&hourly=temperature_2m,wind_speed_10m,wind_direction_10m&forecast_days=2
```

### レスポンス例

```json
{
  "latitude": 35.6895,
  "longitude": 139.6917,
  "generationtime_ms": 0.123,
  "utc_offset_seconds": 0,
  "timezone": "GMT",
  "timezone_abbreviation": "GMT",
  "elevation": 10.0,
  "hourly_units": {
    "time": "iso8601",
    "temperature_2m": "°C",
    "wind_speed_10m": "m/s",
    "wind_direction_10m": "°"
  },
  "hourly": {
    "time": [
      "2026-01-14T00:00",
      "2026-01-14T01:00",
      "2026-01-14T02:00",
      ...
    ],
    "temperature_2m": [
      12.5,
      12.3,
      12.1,
      ...
    ],
    "wind_speed_10m": [
      4.5,
      5.2,
      5.8,
      ...
    ],
    "wind_direction_10m": [
      220,
      225,
      230,
      ...
    ]
  }
}
```

### 取得可能なデータ

| データ項目 | パラメータ名 | 単位 | 説明 |
|----------|------------|------|------|
| 気温 | `temperature_2m` | °C | 地上2mの気温 |
| 風速 | `wind_speed_10m` | m/s | 地上10mの風速 |
| 風向 | `wind_direction_10m` | ° | 風向（0°=北） |
| 湿度 | `relative_humidity_2m` | % | 相対湿度 |
| 降水量 | `precipitation` | mm | 降水量 |
| 雲量 | `cloud_cover` | % | 雲量 |

---

## Open-Meteo Marine API

### 概要

海洋気象データを提供する無料API。APIキー不要。

**公式ドキュメント**: https://open-meteo.com/en/docs/marine-weather-api

### エンドポイント

```
GET https://marine-api.open-meteo.com/v1/marine
```

### パラメータ

| パラメータ | 型 | 必須 | 説明 |
|----------|-----|------|------|
| `latitude` | float | ✅ | 緯度（-90〜90） |
| `longitude` | float | ✅ | 経度（-180〜180） |
| `hourly` | string | ✅ | 取得する海洋データ（カンマ区切り） |
| `forecast_days` | integer | ❌ | 予報日数（デフォルト: 7） |

### TideScopeでの使用例

```
https://marine-api.open-meteo.com/v1/marine?latitude=35.6895&longitude=139.6917&hourly=wave_height,wave_direction,wave_period,wind_wave_height,swell_wave_height&forecast_days=2
```

### レスポンス例

```json
{
  "latitude": 35.6895,
  "longitude": 139.6917,
  "generationtime_ms": 0.234,
  "utc_offset_seconds": 0,
  "timezone": "GMT",
  "timezone_abbreviation": "GMT",
  "hourly_units": {
    "time": "iso8601",
    "wave_height": "m",
    "wave_direction": "°",
    "wave_period": "s",
    "wind_wave_height": "m",
    "swell_wave_height": "m"
  },
  "hourly": {
    "time": [
      "2026-01-14T00:00",
      "2026-01-14T01:00",
      "2026-01-14T02:00",
      ...
    ],
    "wave_height": [
      1.2,
      1.3,
      1.4,
      ...
    ],
    "wave_direction": [
      180,
      185,
      190,
      ...
    ],
    "wave_period": [
      6.5,
      6.7,
      6.8,
      ...
    ],
    "wind_wave_height": [
      0.5,
      0.6,
      0.7,
      ...
    ],
    "swell_wave_height": [
      0.7,
      0.7,
      0.7,
      ...
    ]
  }
}
```

### 取得可能なデータ

| データ項目 | パラメータ名 | 単位 | 説明 |
|----------|------------|------|------|
| 波高 | `wave_height` | m | 総合的な波の高さ |
| 波向 | `wave_direction` | ° | 波の向き（0°=北） |
| 波周期 | `wave_period` | s | 波の周期 |
| 風浪高 | `wind_wave_height` | m | 風による波の高さ |
| うねり高 | `swell_wave_height` | m | うねりの高さ |

---

## WorldTides API

### 概要

世界中の潮汐データを提供するAPI。無料プランは月3000リクエストまで。

**公式ドキュメント**: https://www.worldtides.info/apidocs

### エンドポイント

```
GET https://www.worldtides.info/api/v3
```

### パラメータ

| パラメータ | 型 | 必須 | 説明 |
|----------|-----|------|------|
| `heights` | flag | ✅ | 潮位データを取得 |
| `extremes` | flag | ✅ | 満潮・干潮データを取得 |
| `lat` | float | ✅ | 緯度（-90〜90） |
| `lon` | float | ✅ | 経度（-180〜180） |
| `start` | integer | ✅ | 開始時刻（UNIXタイムスタンプ） |
| `length` | integer | ✅ | 取得期間（秒） |
| `key` | string | ✅ | APIキー |

### TideScopeでの使用例

```
https://www.worldtides.info/api/v3?heights&extremes&lat=35.6895&lon=139.6917&start=1705190400&length=86400&key=YOUR_API_KEY
```

### レスポンス例

```json
{
  "status": 200,
  "callCount": 1,
  "copyright": "Tidal data retrieved from www.worldtides.info. Copyright (c) 2014-2024 Brainware LLC. Licensed for use of individual spatial coordinates on behalf of\/by an end-user, for non-commercial use. Coordinates: 35.6895,139.6917",
  "requestLat": 35.6895,
  "requestLon": 139.6917,
  "responseLat": 35.69,
  "responseLon": 139.70,
  "atlas": "TPXO9",
  "station": "Tokyo",
  "timezone": "Asia/Tokyo",
  "unit": "m",
  "datum": "MSL",
  "heights": [
    {
      "dt": 1705190400,
      "height": 1.23
    },
    {
      "dt": 1705194000,
      "height": 1.45
    },
    {
      "dt": 1705197600,
      "height": 1.67
    },
    ...
  ],
  "extremes": [
    {
      "dt": 1705200000,
      "height": 2.45,
      "type": "High"
    },
    {
      "dt": 1705222800,
      "height": 0.12,
      "type": "Low"
    },
    {
      "dt": 1705245600,
      "height": 2.38,
      "type": "High"
    }
  ]
}
```

### レスポンスフィールド

| フィールド | 型 | 説明 |
|----------|-----|------|
| `status` | integer | HTTPステータスコード |
| `callCount` | integer | 今月の呼び出し回数 |
| `heights` | array | 潮位データの配列 |
| `heights[].dt` | integer | 時刻（UNIXタイムスタンプ） |
| `heights[].height` | float | 潮位（m） |
| `extremes` | array | 満潮・干潮データの配列 |
| `extremes[].dt` | integer | 時刻（UNIXタイムスタンプ） |
| `extremes[].height` | float | 潮位（m） |
| `extremes[].type` | string | 種類（"High"=満潮, "Low"=干潮） |

### モックデータ

APIキーが設定されていない場合、TideScopeは以下のようなモックデータを生成します：

```rust
// 簡易的な潮汐曲線を生成
let height = 1.5 + 1.0 * (hour * 2.0).sin();
```

これにより、デモ環境でもアプリの動作確認が可能です。

---

## エラーハンドリング

### Open-Meteo API

**エラーレスポンス例**:
```json
{
  "error": true,
  "reason": "Latitude must be in range of -90 to 90°. Given: 100.0"
}
```

**TideScopeでの処理**:
```rust
let data = response
    .json::<WeatherData>()
    .await
    .map_err(|e| format!("Failed to parse weather data: {}", e))?;
```

### WorldTides API

**エラーレスポンス例**:
```json
{
  "status": 401,
  "error": "Invalid API key"
}
```

**TideScopeでの処理**:
- APIキーが未設定の場合、自動的にモックデータを返す
- 通信エラーの場合、エラーメッセージをReact側に返す

### 一般的なエラー

| エラー | 原因 | 解決方法 |
|-------|------|---------|
| Network Error | インターネット接続の問題 | 接続を確認 |
| 401 Unauthorized | APIキーが無効 | APIキーを再確認 |
| 429 Too Many Requests | レート制限超過 | 時間をおいて再試行 |
| 500 Internal Server Error | API側の問題 | 時間をおいて再試行 |

---

## レート制限

### Open-Meteo API
- **制限**: 10,000リクエスト/日（無料プラン）
- **商用利用**: 有料プランあり

### WorldTides API
- **無料プラン**: 3,000リクエスト/月
- **有料プラン**: 
  - Starter: 15,000リクエスト/月
  - Standard: 100,000リクエスト/月
  - Enterprise: カスタム

---

## 実装例（Rust）

### Weather API呼び出し

```rust
pub async fn fetch_weather_data(lat: f64, lon: f64) -> Result<WeatherData, String> {
    let url = format!(
        "https://api.open-meteo.com/v1/forecast?latitude={}&longitude={}&hourly=temperature_2m,wind_speed_10m,wind_direction_10m&forecast_days=2",
        lat, lon
    );

    let response = reqwest::get(&url)
        .await
        .map_err(|e| format!("Failed to fetch weather data: {}", e))?;

    let data = response
        .json::<WeatherData>()
        .await
        .map_err(|e| format!("Failed to parse weather data: {}", e))?;

    Ok(data)
}
```

### Tide API呼び出し（フォールバック付き）

```rust
pub async fn fetch_tide_data(lat: f64, lon: f64, api_key: Option<&str>) -> Result<TideData, String> {
    // APIキーが設定されていない場合は仮データを返す
    if api_key.is_none() || api_key.unwrap().is_empty() {
        return Ok(generate_mock_tide_data(lat, lon));
    }

    let start = chrono::Utc::now().timestamp();
    let length = 86400; // 24 hours

    let url = format!(
        "https://www.worldtides.info/api/v3?heights&extremes&lat={}&lon={}&start={}&length={}&key={}",
        lat, lon, start, length, api_key.unwrap()
    );

    let response = reqwest::get(&url)
        .await
        .map_err(|e| format!("Failed to fetch tide data: {}", e))?;

    let data = response
        .json::<TideData>()
        .await
        .map_err(|e| format!("Failed to parse tide data: {}", e))?;

    Ok(data)
}
```

---

## 参考リンク

- [Open-Meteo API Documentation](https://open-meteo.com/en/docs)
- [WorldTides API Documentation](https://www.worldtides.info/apidocs)
- [Tauri Invoke Documentation](https://tauri.app/develop/calling-rust/)

---

Last Updated: 2026-01-14
