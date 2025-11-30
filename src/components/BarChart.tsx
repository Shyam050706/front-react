interface BarChartProps {
  data: Array<{
    label: string;
    value: number;
    color?: string;
  }>;
  title?: string;
  maxValue?: number;
  horizontal?: boolean;
}

export default function BarChart({
  data,
  title,
  maxValue,
  horizontal = false,
}: BarChartProps) {
  const chartMaxValue = maxValue || Math.max(...data.map((d) => d.value), 1);
  const chartHeight = 300;
  const chartWidth = 400;

  if (data.length === 0) {
    return (
      <div className="bar-chart-container">
        {title && <h3>{title}</h3>}
        <div className="no-data-chart">No data available</div>
      </div>
    );
  }

  if (horizontal) {
    return (
      <div className="bar-chart-container horizontal">
        {title && <h3>{title}</h3>}
        <div className="horizontal-chart">
          {data.map((item, idx) => {
            const percentage = (item.value / chartMaxValue) * 100;
            return (
              <div key={idx} className="bar-item horizontal-bar-item">
                <label className="bar-label">{item.label}</label>
                <div className="bar-wrapper">
                  <div
                    className="bar"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: item.color || '#2563eb',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.opacity = '0.8';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.opacity = '1';
                    }}
                  >
                    <span className="bar-value">{item.value}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Vertical bar chart
  return (
    <div className="bar-chart-container vertical">
      {title && <h3>{title}</h3>}
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="vertical-chart"
        style={{ maxWidth: '100%', height: 'auto' }}
      >
        {/* Y-axis */}
        <line
          x1="40"
          y1="20"
          x2="40"
          y2={chartHeight - 40}
          stroke="#ccc"
          strokeWidth="2"
        />
        {/* X-axis */}
        <line
          x1="40"
          y1={chartHeight - 40}
          x2={chartWidth - 20}
          y2={chartHeight - 40}
          stroke="#ccc"
          strokeWidth="2"
        />

        {/* Y-axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
          const value = Math.round(chartMaxValue * ratio);
          const y = chartHeight - 40 - (chartHeight - 60) * ratio;
          return (
            <g key={`y-label-${idx}`}>
              <text
                x="35"
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#666"
              >
                {value}
              </text>
              <line
                x1="35"
                y1={y}
                x2="40"
                y2={y}
                stroke="#eee"
                strokeWidth="1"
              />
            </g>
          );
        })}

        {/* Bars */}
        {data.map((item, idx) => {
          const barWidth = (chartWidth - 60) / data.length - 10;
          const x = 50 + idx * (barWidth + 10);
          const percentage = (item.value / chartMaxValue) * 100;
          const barHeightValue = (percentage / 100) * (chartHeight - 60);
          const y = chartHeight - 40 - barHeightValue;

          return (
            <g key={idx}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeightValue}
                fill={item.color || '#2563eb'}
                style={{ cursor: 'pointer', transition: 'opacity 0.3s' }}
                className="bar-rect"
                onMouseEnter={(e) => {
                  (e.currentTarget as SVGRectElement).style.opacity = '0.8';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as SVGRectElement).style.opacity = '1';
                }}
              />
              <text
                x={x + barWidth / 2}
                y={chartHeight - 25}
                textAnchor="middle"
                fontSize="11"
                fill="#666"
              >
                {item.label}
              </text>
              <text
                x={x + barWidth / 2}
                y={y - 5}
                textAnchor="middle"
                fontSize="11"
                fontWeight="bold"
                fill="#333"
              >
                {item.value}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
