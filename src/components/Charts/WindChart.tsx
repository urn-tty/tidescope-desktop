import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { WeatherData } from '../../types';

interface WindChartProps {
  data: WeatherData;
}

export const WindChart = ({ data }: WindChartProps) => {
  if (!data.hourly.wind_speed_10m || data.hourly.wind_speed_10m.length === 0) {
    return <div className="chart-empty">風データがありません</div>;
  }

  // データを整形（最初の24時間のみ）
  const chartData = data.hourly.time.slice(0, 24).map((time, index) => ({
    time: format(new Date(time), 'HH:mm'),
    windSpeed: data.hourly.wind_speed_10m?.[index] || 0,
    windDirection: data.hourly.wind_direction_10m?.[index] || 0,
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">風速・風向 (Wind)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis label={{ value: '風速 (m/s)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="windSpeed"
            stroke="#4CAF50"
            strokeWidth={2}
            dot={false}
            name="風速"
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="wind-info">
        <div className="info-item">
          <span className="info-label">平均風速:</span>
          <span className="info-value">
            {(chartData.reduce((sum, d) => sum + d.windSpeed, 0) / chartData.length).toFixed(1)} m/s
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">最大風速:</span>
          <span className="info-value">
            {Math.max(...chartData.map((d) => d.windSpeed)).toFixed(1)} m/s
          </span>
        </div>
      </div>
    </div>
  );
};
