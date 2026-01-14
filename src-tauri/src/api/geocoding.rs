use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct GeocodingResult {
    pub display_name: String,
    pub address: Option<Address>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Address {
    pub country: Option<String>,
    pub state: Option<String>,
    pub city: Option<String>,
    pub town: Option<String>,
    pub village: Option<String>,
    pub suburb: Option<String>,
    pub county: Option<String>,
}

pub async fn reverse_geocode(lat: f64, lon: f64) -> Result<GeocodingResult, String> {
    let url = format!(
        "https://nominatim.openstreetmap.org/reverse?format=json&lat={}&lon={}&zoom=18&addressdetails=1",
        lat, lon
    );

    let client = reqwest::Client::new();
    let response = client
        .get(&url)
        .header("User-Agent", "TideScope/1.0")
        .send()
        .await
        .map_err(|e| format!("Failed to fetch geocoding data: {}", e))?;

    let data = response
        .json::<GeocodingResult>()
        .await
        .map_err(|e| format!("Failed to parse geocoding data: {}", e))?;

    Ok(data)
}

// 地名を整形して返す
pub fn format_location_name(result: &GeocodingResult) -> String {
    if let Some(addr) = &result.address {
        let mut parts = Vec::new();
        
        // 市区町村
        if let Some(city) = &addr.city {
            parts.push(city.clone());
        } else if let Some(town) = &addr.town {
            parts.push(town.clone());
        } else if let Some(village) = &addr.village {
            parts.push(village.clone());
        }
        
        // 都道府県
        if let Some(state) = &addr.state {
            parts.push(state.clone());
        }
        
        // 国
        if let Some(country) = &addr.country {
            parts.push(country.clone());
        }
        
        if !parts.is_empty() {
            return parts.join(", ");
        }
    }
    
    // 住所情報がない場合はdisplay_nameを返す
    result.display_name.clone()
}
