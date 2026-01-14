import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { WeatherData } from '../../types';

interface TempChartProps {
  data: WeatherData;
}

export const TempChart = ({ data }: TempChartProps) => {
  if (!data.hourly.temperature_2m || data.hourly.temperature_2m.length === 0) {
    return <div className="chart-empty">気温データがありません</div>;
  }

  // データを整形（最初の24時間のみ）
  const chartData = data.hourly.time.slice(0, 24).map((time, index) => ({
    time: format(new Date(time), 'HH:mm'),
    temperature: data.hourly.temperature_2m?.[index] || 0,
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">気温 (Temperature)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis label={{ value: '気温 (°C)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#FF5722"
            strokeWidth={2}
            dot={false}
            name="気温"
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="temp-info">
        <div className="info-item">
          <span className="info-label">平均気温:</span>
          <span className="info-value">
            {(chartData.reduce((sum, d) => sum + d.temperature, 0) / chartData.length).toFixed(1)}°C
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">最高気温:</span>
          <span className="info-value">
            {Math.max(...chartData.map((d) => d.temperature)).toFixed(1)}°C
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">最低気温:</span>
          <span className="info-value">
            {Math.min(...chartData.map((d) => d.temperature)).toFixed(1)}°C
          </span>
        </div>
      </div>
    </div>
  );
};
