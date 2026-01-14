import './ChartSkeleton.css';

export const ChartSkeleton = () => {
  return (
    <div className="chart-skeleton">
      <div className="skeleton-header">
        <div className="skeleton-title"></div>
        <div className="skeleton-badge"></div>
      </div>
      <div className="skeleton-graph">
        <div className="skeleton-y-axis"></div>
        <div className="skeleton-graph-area">
          <div className="skeleton-line"></div>
        </div>
        <div className="skeleton-x-axis"></div>
      </div>
      <div className="skeleton-legend">
        <div className="skeleton-legend-item"></div>
        <div className="skeleton-legend-item"></div>
        <div className="skeleton-legend-item"></div>
      </div>
    </div>
  );
};

export const TideExtremeSkeleton = () => {
  return (
    <div className="extremes-list-skeleton">
      <div className="extreme-item-skeleton">
        <div className="skeleton-icon"></div>
        <div className="skeleton-text short"></div>
        <div className="skeleton-text"></div>
      </div>
      <div className="extreme-item-skeleton">
        <div className="skeleton-icon"></div>
        <div className="skeleton-text short"></div>
        <div className="skeleton-text"></div>
      </div>
      <div className="extreme-item-skeleton">
        <div className="skeleton-icon"></div>
        <div className="skeleton-text short"></div>
        <div className="skeleton-text"></div>
      </div>
    </div>
  );
};
