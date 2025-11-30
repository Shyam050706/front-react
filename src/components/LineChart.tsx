interface LineChartProps {
  data: Array<{
    label: string;
    value: number;
  }>;
  title?: string;
  color?: string;
}

export default function LineChart({
  data,
  title,
  color = '#2563eb',
}: LineChartProps) {
  const chartWidth = 500;
  const chartHeight = 300;
  const padding = 40;
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  if (data.length === 0) {
    return (
      <div className="line-chart-container">
        {title && <h3>{title}</h3>}
        <div className="no-data-chart">No data available</div>
      </div>
    );
  }

  const pointSpacing = (chartWidth - 2 * padding) / Math.max(data.length - 1, 1);
  const points = data.map((item, idx) => {
    const x = padding + idx * pointSpacing;
    const y = chartHeight - padding - (item.value / maxValue) * (chartHeight - 2 * padding);
    return { x, y, value: item.value, label: item.label };
  });

  // Create path for the line
  const pathData = points
    .map((point, idx) => `${idx === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');

  return (
    <div className="line-chart-container">
      {title && <h3>{title}</h3>}
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="line-chart"
        style={{ maxWidth: '100%', height: 'auto' }}
      >
        {/* Y-axis */}
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={chartHeight - padding}
          stroke="#ccc"
          strokeWidth="2"
        />
        {/* X-axis */}
        <line
          x1={padding}
          y1={chartHeight - padding}
          x2={chartWidth - padding}
          y2={chartHeight - padding}
          stroke="#ccc"
          strokeWidth="2"
        />

        {/* Y-axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
          const value = Math.round(maxValue * ratio);
          const y = chartHeight - padding - (chartHeight - 2 * padding) * ratio;
          return (
            <g key={`y-label-${idx}`}>
              <text
                x={padding - 5}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#666"
              >
                {value}
              </text>
              <line
                x1={padding - 5}
                y1={y}
                x2={padding}
                y2={y}
                stroke="#eee"
                strokeWidth="1"
              />
            </g>
          );
        })}

        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((ratio, idx) => {
          const y = chartHeight - padding - (chartHeight - 2 * padding) * ratio;
          return (
            <line
              key={`grid-${idx}`}
              x1={padding}
              y1={y}
              x2={chartWidth - padding}
              y2={y}
              stroke="#f0f0f0"
              strokeWidth="1"
              strokeDasharray="4"
            />
          );
        })}

        {/* Area fill under the line */}
        <path
          d={`${pathData} L ${points[points.length - 1].x} ${chartHeight - padding} L ${padding} ${chartHeight - padding} Z`}
          fill={color}
          opacity="0.1"
        />

        {/* Line */}
        <path
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Points */}
        {points.map((point, idx) => (
          <g key={idx}>
            <circle
              cx={point.x}
              cy={point.y}
              r="4"
              fill={color}
              style={{ cursor: 'pointer' }}
              className="line-point"
            />
            <circle
              cx={point.x}
              cy={point.y}
              r="6"
              fill={color}
              opacity="0"
              style={{ cursor: 'pointer' }}
              className="line-point-hover"
            />
            <text
              x={point.x}
              y={point.y - 15}
              textAnchor="middle"
              fontSize="11"
              fontWeight="bold"
              fill="#333"
              className="line-point-label"
              style={{ opacity: 0 }}
              onMouseEnter={(e) => {
                (e.currentTarget as SVGTextElement).style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as SVGTextElement).style.opacity = '0';
              }}
            >
              {point.value}
            </text>
          </g>
        ))}

        {/* X-axis labels */}
        {data.map((item, idx) => {
          const point = points[idx];
          return (
            <text
              key={`x-label-${idx}`}
              x={point.x}
              y={chartHeight - padding + 20}
              textAnchor="middle"
              fontSize="10"
              fill="#666"
            >
              {item.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
