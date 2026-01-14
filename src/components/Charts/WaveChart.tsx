import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { MarineData } from '../../types';

interface WaveChartProps {
  data: MarineData;
}

export const WaveChart = ({ data }: WaveChartProps) => {
  if (!data.hourly.wave_height || data.hourly.wave_height.length === 0) {
    return <div className="chart-empty">波データがありません</div>;
  }

  // データを整形（最初の24時間のみ）
  const chartData = data.hourly.time.slice(0, 24).map((time, index) => ({
    time: format(new Date(time), 'HH:mm'),
    waveHeight: data.hourly.wave_height?.[index] || 0,
    windWave: data.hourly.wind_wave_height?.[index] || 0,
    swellWave: data.hourly.swell_wave_height?.[index] || 0,
  }));

  return (
    <div className="chart-container">
      <h3 className="chart-title">波高 (Wave)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis label={{ value: '波高 (m)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="waveHeight"
            stroke="#2196F3"
            strokeWidth={2}
            dot={false}
            name="総波高"
          />
          <Line
            type="monotone"
            dataKey="windWave"
            stroke="#FF9800"
            strokeWidth={1.5}
            dot={false}
            name="風浪"
            strokeDasharray="5 5"
          />
          <Line
            type="monotone"
            dataKey="swellWave"
            stroke="#9C27B0"
            strokeWidth={1.5}
            dot={false}
            name="うねり"
            strokeDasharray="5 5"
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="wave-info">
        <div className="info-item">
          <span className="info-label">平均波高:</span>
          <span className="info-value">
            {(chartData.reduce((sum, d) => sum + d.waveHeight, 0) / chartData.length).toFixed(2)} m
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">最大波高:</span>
          <span className="info-value">
            {Math.max(...chartData.map((d) => d.waveHeight)).toFixed(2)} m
          </span>
        </div>
      </div>
    </div>
  );
};
