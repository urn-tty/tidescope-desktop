import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { TideData, TidePhase } from '../../types';

interface TideChartProps {
  data: TideData;
  tidePhase?: TidePhase;
}

export const TideChart = ({ data, tidePhase }: TideChartProps) => {
  if (!data.heights || data.heights.length === 0) {
    return <div className="chart-empty">潮汐データがありません</div>;
  }

  // データを整形
  const chartData = data.heights.map((h) => ({
    time: format(new Date(h.dt * 1000), 'HH:mm'),
    timestamp: h.dt,
    height: h.height,
  }));

  // 満潮・干潮の位置
  const extremes = data.extremes || [];

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title">潮汐 (Tide)</h3>
        {tidePhase && (
          <div className="tide-phase-badge">
            <span className={`phase-name phase-${tidePhase.phase_name}`}>
              {tidePhase.phase_name}
            </span>
            <span className="moon-age">月齢 {tidePhase.moon_age.toFixed(1)}</span>
          </div>
        )}
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis label={{ value: '潮位 (m)', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="height"
            stroke="#2196F3"
            strokeWidth={2}
            dot={false}
            name="潮位"
          />
          {extremes.map((extreme, index) => (
            <ReferenceLine
              key={index}
              x={format(new Date(extreme.dt * 1000), 'HH:mm')}
              stroke={extreme.type === 'High' ? '#FF5722' : '#4CAF50'}
              strokeDasharray="3 3"
              label={{
                value: extreme.type === 'High' ? '満潮' : '干潮',
                position: 'top',
              }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
      <div className="extremes-list">
        {extremes.map((extreme, index) => (
          <div key={index} className="extreme-item">
            <span className={`extreme-type ${extreme.type.toLowerCase()}`}>
              {extreme.type === 'High' ? '🌊 満潮' : '🏖️ 干潮'}
            </span>
            <span className="extreme-time">
              {format(new Date(extreme.dt * 1000), 'HH:mm')}
            </span>
            <span className="extreme-height">{extreme.height.toFixed(2)}m</span>
          </div>
        ))}
      </div>
    </div>
  );
};
