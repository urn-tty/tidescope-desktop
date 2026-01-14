use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct TideData {
    pub status: i32,
    pub callCount: Option<i32>,
    pub copyright: Option<String>,
    pub requestLat: Option<f64>,
    pub requestLon: Option<f64>,
    pub responseLat: Option<f64>,
    pub responseLon: Option<f64>,
    pub atlas: Option<String>,
    pub station: Option<String>,
    pub timezone: Option<String>,
    pub unit: Option<String>,
    pub datum: Option<String>,
    pub heights: Option<Vec<TideHeight>>,
    pub extremes: Option<Vec<TideExtreme>>,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct TideHeight {
    pub dt: i64,
    pub height: f64,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct TideExtreme {
    pub dt: i64,
    pub height: f64,
    #[serde(rename = "type")]
    pub tide_type: String,
}

// WorldTides API - 無料プランは3000リクエスト/月
// APIキーが必要ですが、デモ用に仮データを返す実装も含める
pub async fn fetch_tide_data(lat: f64, lon: f64, api_key: Option<&str>, date: Option<String>) -> Result<TideData, String> {
    // APIキーが設定されていない場合は仮データを返す
    if api_key.is_none() || api_key.unwrap().is_empty() {
        return Ok(generate_mock_tide_data(lat, lon, date.as_deref()));
    }

    let start = if let Some(date_str) = date {
        // 指定された日付の00:00のタイムスタンプを取得
        let naive_date = chrono::NaiveDate::parse_from_str(&date_str, "%Y-%m-%d")
            .map_err(|e| format!("Invalid date format: {}", e))?;
        let naive_datetime = naive_date.and_hms_opt(0, 0, 0)
            .ok_or("Failed to create datetime")?;
        naive_datetime.and_utc().timestamp()
    } else {
        chrono::Utc::now().timestamp()
    };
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

// デモ用のモックデータ生成
fn generate_mock_tide_data(lat: f64, lon: f64, date: Option<&str>) -> TideData {
    let start_timestamp = if let Some(date_str) = date {
        // 指定された日付の00:00のタイムスタンプを取得
        match chrono::NaiveDate::parse_from_str(date_str, "%Y-%m-%d") {
            Ok(naive_date) => {
                match naive_date.and_hms_opt(0, 0, 0) {
                    Some(naive_datetime) => naive_datetime.and_utc().timestamp(),
                    None => chrono::Utc::now().timestamp()
                }
            },
            Err(_) => chrono::Utc::now().timestamp()
        }
    } else {
        chrono::Utc::now().timestamp()
    };
    let mut heights = Vec::new();
    let mut extremes = Vec::new();

    // 24時間分の潮位データを生成（1時間ごと）
    for i in 0..24 {
        let time = start_timestamp + (i * 3600);
        let hour = (i as f64) / 24.0 * 2.0 * std::f64::consts::PI;
        let height = 1.5 + 1.0 * (hour * 2.0).sin(); // 簡易的な潮汐曲線
        heights.push(TideHeight {
            dt: time,
            height,
        });
    }

    // 満潮・干潮の極値を生成
    extremes.push(TideExtreme {
        dt: start_timestamp + 6 * 3600,
        height: 2.4,
        tide_type: "High".to_string(),
    });
    extremes.push(TideExtreme {
        dt: start_timestamp + 12 * 3600,
        height: 0.6,
        tide_type: "Low".to_string(),
    });
    extremes.push(TideExtreme {
        dt: start_timestamp + 18 * 3600,
        height: 2.5,
        tide_type: "High".to_string(),
    });

    TideData {
        status: 200,
        callCount: Some(0),
        copyright: Some("Mock Data".to_string()),
        requestLat: Some(lat),
        requestLon: Some(lon),
        responseLat: Some(lat),
        responseLon: Some(lon),
        atlas: Some("mock".to_string()),
        station: Some("Mock Station".to_string()),
        timezone: Some("UTC".to_string()),
        unit: Some("m".to_string()),
        datum: Some("MSL".to_string()),
        heights: Some(heights),
        extremes: Some(extremes),
    }
}
