export interface Location {
  lat: number;
  lon: number;
  name?: string;
  displayName?: string;
}

export interface WeatherData {
  latitude: number;
  longitude: number;
  hourly: {
    time: string[];
    temperature_2m?: number[];
    wind_speed_10m?: number[];
    wind_direction_10m?: number[];
  };
}

export interface MarineData {
  latitude: number;
  longitude: number;
  hourly: {
    time: string[];
    wave_height?: number[];
    wave_direction?: number[];
    wave_period?: number[];
    wind_wave_height?: number[];
    swell_wave_height?: number[];
  };
}

export interface TideHeight {
  dt: number;
  height: number;
}

export interface TideExtreme {
  dt: number;
  height: number;
  type: string;
}

export interface TideData {
  status: number;
  callCount?: number;
  copyright?: string;
  requestLat?: number;
  requestLon?: number;
  responseLat?: number;
  responseLon?: number;
  atlas?: string;
  station?: string;
  timezone?: string;
  unit?: string;
  datum?: string;
  heights?: TideHeight[];
  extremes?: TideExtreme[];
}

export interface TidePhase {
  phase_name: string;      // 大潮、中潮、小潮、長潮、若潮
  moon_age: number;         // 月齢
  description: string;      // 説明
}

export interface CombinedData {
  weather?: WeatherData;
  marine?: MarineData;
  tide?: TideData;
  location: Location;
  timestamp: number;
  tidePhase?: TidePhase;    // 潮回り情報
}

export type ViewMode = 'map' | 'calendar';
export type DataView = 'tide' | 'wind' | 'wave' | 'temperature';
