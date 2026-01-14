import { useState } from 'react';
import Calendar from 'react-calendar';
import { format } from 'date-fns';
import { useLocationStore } from '../../stores/locationStore';
import { useWeatherData } from '../../hooks/useWeatherData';
import { TideChart } from '../Charts/TideChart';
import { WindChart } from '../Charts/WindChart';
import { WaveChart } from '../Charts/WaveChart';
import { ChartSkeleton } from '../Skeleton/ChartSkeleton';
import 'react-calendar/dist/Calendar.css';
import './CalendarView.css';

export const CalendarView = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const { selectedLocation, data, setData, loading, setLoading, setError } = useLocationStore();
  const { fetchAllData } = useWeatherData();

  const handleDateChange = async (date: Date) => {
    setSelectedDate(date);

    if (!selectedLocation) {
      setError('地点が選択されていません');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // 選択した日付のデータを取得
      const fetchedData = await fetchAllData(selectedLocation, date);
      setData(fetchedData);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'データの取得に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedLocation) {
    return (
      <div className="calendar-empty">
        <h2>📍 地点を選択してください</h2>
        <p>先にマップビューで地点を選択してください</p>
      </div>
    );
  }

  return (
    <div className="calendar-view">
      <div className="calendar-section">
        <h2>📅 釣行カレンダー</h2>
        <Calendar
          onChange={(value) => handleDateChange(value as Date)}
          value={selectedDate}
          locale="ja-JP"
        />
        <div className="selected-date-info">
          <h3>選択日: {format(selectedDate, 'yyyy年MM月dd日')}</h3>
        </div>
      </div>

      {loading ? (
        <div className="calendar-data-section">
          <h3>📊 {format(selectedDate, 'MM月dd日')} のデータ</h3>
          <p className="loading-text">データを取得中...</p>
          <div className="calendar-charts">
            <ChartSkeleton />
            <ChartSkeleton />
            <ChartSkeleton />
          </div>
        </div>
      ) : data ? (
        <div className="calendar-data-section">
          <h3>📊 {format(selectedDate, 'MM月dd日')} のデータ</h3>
          {data.location.displayName && (
            <p className="calendar-location-name">📍 {data.location.displayName}</p>
          )}
          <div className="calendar-charts">
            {data.tide && <TideChart data={data.tide} tidePhase={data.tidePhase} />}
            {data.weather && <WindChart data={data.weather} />}
            {data.marine && <WaveChart data={data.marine} />}
          </div>

          <div className="fishing-score">
            <h3>🎣 釣行適性（ヒラスズキ・青物）</h3>
            <div className="score-content">
              {calculateFishingScore(data)}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

// 釣行適性を簡易評価（ヒラスズキ・青物向け）
function calculateFishingScore(data: any): React.JSX.Element {
  let score = 40; // ベーススコア
  const factors: string[] = [];

  // 風速チェック（荒れ気味が好条件）
  if (data.weather?.hourly.wind_speed_10m) {
    const avgWind = data.weather.hourly.wind_speed_10m
      .slice(0, 24)
      .reduce((sum: number, val: number) => sum + val, 0) / 24;
    const maxWind = Math.max(...data.weather.hourly.wind_speed_10m.slice(0, 24));
    
    if (avgWind >= 7 && avgWind <= 12) {
      score += 25;
      factors.push('🌟 適度な風（最高！）サラシが発生');
    } else if (avgWind >= 5 && avgWind < 7) {
      score += 15;
      factors.push('✅ やや風あり（好条件）波が立つ');
    } else if (avgWind >= 3 && avgWind < 5) {
      score += 5;
      factors.push('⚠️ 穏やか（普通）活性やや低め');
    } else if (avgWind < 3) {
      score -= 10;
      factors.push('❌ ベタ凪（厳しい）活性低い');
    } else if (avgWind > 12) {
      score -= 20;
      factors.push('⚠️ 強風（危険）無理は禁物');
    }
    
    if (maxWind > 15) {
      factors.push('⚠️ 突風注意！安全第一');
    }
  }

  // 波高チェック（高波が好条件）
  if (data.marine?.hourly.wave_height) {
    const avgWave = data.marine.hourly.wave_height
      .slice(0, 24)
      .reduce((sum: number, val: number) => sum + val, 0) / 24;
    const maxWave = Math.max(...data.marine.hourly.wave_height.slice(0, 24));
    
    if (avgWave >= 1.0 && avgWave <= 2.5) {
      score += 25;
      factors.push('🌟 荒れ気味（最高！）ベイト岸寄り');
    } else if (avgWave >= 0.7 && avgWave < 1.0) {
      score += 15;
      factors.push('✅ うねりあり（好条件）');
    } else if (avgWave >= 0.4 && avgWave < 0.7) {
      score += 5;
      factors.push('⚠️ 波低め（普通）');
    } else if (avgWave < 0.4) {
      score -= 10;
      factors.push('❌ ベタ凪（厳しい）');
    } else if (avgWave > 2.5) {
      score -= 15;
      factors.push('⚠️ 高波（危険）足場注意');
    }
    
    if (maxWave > 3.5) {
      factors.push('🚨 安全第一！無理は禁物');
    }
  }

  // 潮汐チェック（満潮・干潮のタイミング＝潮の動き）
  if (data.tide?.extremes && data.tide.extremes.length > 0) {
    score += 20;
    factors.push('✅ 潮が動く（回遊に期待）');
  }
  
  // 大潮ボーナス
  if (data.tidePhase?.phase_name === '大潮') {
    score += 15;
    factors.push('🌙 大潮（ベストタイミング！）');
  } else if (data.tidePhase?.phase_name === '中潮') {
    score += 5;
    factors.push('🌙 中潮（良い潮回り）');
  }

  // スコアを0-100に正規化
  score = Math.max(0, Math.min(100, score));

  let rating = '';
  let emoji = '';
  if (score >= 80) {
    rating = '最高';
    emoji = '🌟';
  } else if (score >= 60) {
    rating = '良好';
    emoji = '👍';
  } else if (score >= 40) {
    rating = '普通';
    emoji = '😐';
  } else {
    rating = '悪い';
    emoji = '👎';
  }

  return (
    <div className="score-result">
      <div className="score-badge">
        <span className="score-emoji">{emoji}</span>
        <span className="score-rating">{rating}</span>
        <span className="score-value">{score}/100</span>
      </div>
      <ul className="score-factors">
        {factors.map((factor, index) => (
          <li key={index}>{factor}</li>
        ))}
      </ul>
    </div>
  );
}
