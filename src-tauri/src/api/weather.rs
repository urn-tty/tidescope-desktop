use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct WeatherData {
    pub latitude: f64,
    pub longitude: f64,
    pub hourly: HourlyData,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct HourlyData {
    pub time: Vec<String>,
    pub temperature_2m: Option<Vec<f64>>,
    pub wind_speed_10m: Option<Vec<f64>>,
    pub wind_direction_10m: Option<Vec<f64>>,
    pub wave_height: Option<Vec<f64>>,
    pub wave_direction: Option<Vec<f64>>,
    pub wave_period: Option<Vec<f64>>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct MarineData {
    pub latitude: f64,
    pub longitude: f64,
    pub hourly: MarineHourlyData,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct MarineHourlyData {
    pub time: Vec<String>,
    pub wave_height: Option<Vec<f64>>,
    pub wave_direction: Option<Vec<f64>>,
    pub wave_period: Option<Vec<f64>>,
    pub wind_wave_height: Option<Vec<f64>>,
    pub swell_wave_height: Option<Vec<f64>>,
}

pub async fn fetch_weather_data(lat: f64, lon: f64, date: Option<String>) -> Result<WeatherData, String> {
    let url = if let Some(date_str) = date {
        // 特定の日付のデータを取得（その日と翌日）
        let start_date = chrono::NaiveDate::parse_from_str(&date_str, "%Y-%m-%d")
            .map_err(|e| format!("Invalid date format: {}", e))?;
        let end_date = start_date + chrono::Duration::days(1);
        
        format!(
            "https://api.open-meteo.com/v1/forecast?latitude={}&longitude={}&hourly=temperature_2m,wind_speed_10m,wind_direction_10m&start_date={}&end_date={}",
            lat, lon, start_date.format("%Y-%m-%d"), end_date.format("%Y-%m-%d")
        )
    } else {
        // デフォルト：現在から2日分
        format!(
            "https://api.open-meteo.com/v1/forecast?latitude={}&longitude={}&hourly=temperature_2m,wind_speed_10m,wind_direction_10m&forecast_days=2",
            lat, lon
        )
    };

    let response = reqwest::get(&url)
        .await
        .map_err(|e| format!("Failed to fetch weather data: {}", e))?;

    let data = response
        .json::<WeatherData>()
        .await
        .map_err(|e| format!("Failed to parse weather data: {}", e))?;

    Ok(data)
}

pub async fn fetch_marine_data(lat: f64, lon: f64, date: Option<String>) -> Result<MarineData, String> {
    let url = if let Some(date_str) = date {
        // 特定の日付のデータを取得（その日と翌日）
        let start_date = chrono::NaiveDate::parse_from_str(&date_str, "%Y-%m-%d")
            .map_err(|e| format!("Invalid date format: {}", e))?;
        let end_date = start_date + chrono::Duration::days(1);
        
        format!(
            "https://marine-api.open-meteo.com/v1/marine?latitude={}&longitude={}&hourly=wave_height,wave_direction,wave_period,wind_wave_height,swell_wave_height&start_date={}&end_date={}",
            lat, lon, start_date.format("%Y-%m-%d"), end_date.format("%Y-%m-%d")
        )
    } else {
        // デフォルト：現在から2日分
        format!(
            "https://marine-api.open-meteo.com/v1/marine?latitude={}&longitude={}&hourly=wave_height,wave_direction,wave_period,wind_wave_height,swell_wave_height&forecast_days=2",
            lat, lon
        )
    };

    let response = reqwest::get(&url)
        .await
        .map_err(|e| format!("Failed to fetch marine data: {}", e))?;

    let data = response
        .json::<MarineData>()
        .await
        .map_err(|e| format!("Failed to parse marine data: {}", e))?;

    Ok(data)
}
