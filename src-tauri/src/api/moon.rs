use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct TidePhase {
    pub phase_name: String,      // 潮回り名（大潮、中潮、小潮、長潮、若潮）
    pub moon_age: f64,            // 月齢
    pub description: String,      // 説明
}

// 月齢を計算
pub fn calculate_moon_age(year: i32, month: u32, day: u32) -> f64 {
    // 2000年1月6日を基準日（新月）とする
    let base_year = 2000;
    let base_month = 1;
    let base_day = 6;
    
    // 各月の日数
    let days_in_month = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    
    // 閏年判定
    let is_leap_year = |y: i32| -> bool {
        (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)
    };
    
    // 基準日からの経過日数を計算
    let mut days = 0;
    
    // 年の差分
    for y in base_year..year {
        days += if is_leap_year(y) { 366 } else { 365 };
    }
    
    // 月の差分
    for m in 1..month {
        let idx = (m - 1) as usize;
        days += days_in_month[idx];
        if m == 2 && is_leap_year(year) {
            days += 1;
        }
    }
    
    // 日の差分
    days += day as i32;
    
    // 基準日分を引く
    days -= base_day;
    for m in 1..base_month {
        let idx = (m - 1) as usize;
        days -= days_in_month[idx];
    }
    
    // 月の周期（朔望月）は約29.53日
    let moon_cycle = 29.53;
    let moon_age = (days as f64 % moon_cycle + moon_cycle) % moon_cycle;
    
    moon_age
}

// 月齢から潮回りを判定
pub fn get_tide_phase_from_moon_age(moon_age: f64) -> TidePhase {
    // 月齢に基づいて潮回りを判定
    let (phase_name, description) = if moon_age <= 1.5 || moon_age >= 28.0 {
        ("大潮", "新月前後。潮の干満差が最も大きい。釣りに最適。")
    } else if moon_age <= 5.0 {
        ("中潮", "大潮と小潮の中間。比較的潮が動く。")
    } else if moon_age <= 8.5 {
        ("小潮", "上弦前後。潮の干満差が小さい。")
    } else if moon_age <= 9.5 {
        ("長潮", "小潮末期。潮の動きが緩慢。")
    } else if moon_age <= 10.5 {
        ("若潮", "小潮から中潮への移行期。")
    } else if moon_age <= 13.5 {
        ("中潮", "大潮と小潮の中間。比較的潮が動く。")
    } else if moon_age <= 16.5 {
        ("大潮", "満月前後。潮の干満差が最も大きい。釣りに最適。")
    } else if moon_age <= 20.0 {
        ("中潮", "大潮と小潮の中間。比較的潮が動く。")
    } else if moon_age <= 23.5 {
        ("小潮", "下弦前後。潮の干満差が小さい。")
    } else if moon_age <= 24.5 {
        ("長潮", "小潮末期。潮の動きが緩慢。")
    } else if moon_age <= 25.5 {
        ("若潮", "小潮から中潮への移行期。")
    } else {
        ("中潮", "大潮と小潮の中間。比較的潮が動く。")
    };
    
    TidePhase {
        phase_name: phase_name.to_string(),
        moon_age,
        description: description.to_string(),
    }
}

// 日付文字列（YYYY-MM-DD）から潮回りを計算
pub fn calculate_tide_phase(date_str: &str) -> Result<TidePhase, String> {
    let parts: Vec<&str> = date_str.split('-').collect();
    if parts.len() != 3 {
        return Err("Invalid date format. Expected YYYY-MM-DD".to_string());
    }
    
    let year = parts[0].parse::<i32>()
        .map_err(|_| "Invalid year".to_string())?;
    let month = parts[1].parse::<u32>()
        .map_err(|_| "Invalid month".to_string())?;
    let day = parts[2].parse::<u32>()
        .map_err(|_| "Invalid day".to_string())?;
    
    let moon_age = calculate_moon_age(year, month, day);
    Ok(get_tide_phase_from_moon_age(moon_age))
}
