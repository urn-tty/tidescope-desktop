import { invoke } from '@tauri-apps/api/core';
import { WeatherData, MarineData, TideData, CombinedData, Location, TidePhase } from '../types';

export const useWeatherData = () => {
  const fetchAllData = async (location: Location, date?: Date): Promise<CombinedData> => {
    try {
      // 日付をYYYY-MM-DD形式に変換
      const dateStr = date ? date.toISOString().split('T')[0] : undefined;

      const [weather, marine, tide, locationName, tidePhase] = await Promise.all([
        invoke<WeatherData>('get_weather_data', {
          lat: location.lat,
          lon: location.lon,
          date: dateStr,
        }),
        invoke<MarineData>('get_marine_data', {
          lat: location.lat,
          lon: location.lon,
          date: dateStr,
        }),
        invoke<TideData>('get_tide_data', {
          lat: location.lat,
          lon: location.lon,
          date: dateStr,
        }),
        invoke<string>('get_location_name', {
          lat: location.lat,
          lon: location.lon,
        }).catch(() => '地名取得中...'), // エラー時のフォールバック
        dateStr
          ? invoke<TidePhase>('get_tide_phase', { date: dateStr }).catch(() => undefined)
          : Promise.resolve(undefined),
      ]);

      return {
        weather,
        marine,
        tide,
        location: {
          ...location,
          displayName: locationName,
        },
        timestamp: Date.now(),
        tidePhase,
      };
    } catch (error) {
      console.error('Error fetching data:', error);
      throw error;
    }
  };

  return { fetchAllData };
};
