mod api;

use api::weather::{fetch_weather_data, fetch_marine_data, WeatherData, MarineData};
use api::tide::{fetch_tide_data, TideData};
use api::geocoding::{reverse_geocode, format_location_name};
use api::moon::{calculate_tide_phase, TidePhase};

#[tauri::command]
async fn get_weather_data(lat: f64, lon: f64, date: Option<String>) -> Result<WeatherData, String> {
    fetch_weather_data(lat, lon, date).await
}

#[tauri::command]
async fn get_marine_data(lat: f64, lon: f64, date: Option<String>) -> Result<MarineData, String> {
    fetch_marine_data(lat, lon, date).await
}

#[tauri::command]
async fn get_tide_data(lat: f64, lon: f64, date: Option<String>) -> Result<TideData, String> {
    // 環境変数からAPIキーを取得（設定されていない場合はモックデータ）
    let api_key = std::env::var("WORLDTIDES_API_KEY").ok();
    fetch_tide_data(lat, lon, api_key.as_deref(), date).await
}

#[tauri::command]
async fn get_location_name(lat: f64, lon: f64) -> Result<String, String> {
    let result = reverse_geocode(lat, lon).await?;
    Ok(format_location_name(&result))
}

#[tauri::command]
fn get_tide_phase(date: String) -> Result<TidePhase, String> {
    calculate_tide_phase(&date)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            get_weather_data,
            get_marine_data,
            get_tide_data,
            get_location_name,
            get_tide_phase
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
