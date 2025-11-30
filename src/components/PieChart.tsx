interface PieChartProps {
  data: Array<{
    label: string;
    value: number;
    color: string;
  }>;
  title?: string;
  size?: number;
}

export default function PieChart({ data, title, size = 300 }: PieChartProps) {
  const radius = size / 2 - 40;
  const centerX = size / 2;
  const centerY = size / 2;

  // Calculate total and percentages
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  if (total === 0) {
    return (
      <div className="pie-chart-container">
        {title && <h3>{title}</h3>}
        <div className="no-data-chart">No data available</div>
      </div>
    );
  }

  let currentAngle = -Math.PI / 2;
  const slices: Array<{
    path: string;
    label: string;
    percentage: number;
    color: string;
  }> = [];

  data.forEach((item) => {
    const sliceAngle = (item.value / total) * 2 * Math.PI;
    const endAngle = currentAngle + sliceAngle;

    // Calculate path
    const startX = centerX + radius * Math.cos(currentAngle);
    const startY = centerY + radius * Math.sin(currentAngle);
    const endX = centerX + radius * Math.cos(endAngle);
    const endY = centerY + radius * Math.sin(endAngle);

    const largeArc = sliceAngle > Math.PI ? 1 : 0;

    const path = `M ${centerX} ${centerY} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 1 ${endX} ${endY} Z`;

    const percentage = ((item.value / total) * 100).toFixed(1);

    slices.push({
      path,
      label: item.label,
      percentage: parseFloat(percentage),
      color: item.color,
    });

    currentAngle = endAngle;
  });

  return (
    <div className="pie-chart-container">
      {title && <h3>{title}</h3>}
      <div className="pie-chart-content">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {slices.map((slice, idx) => (
            <g key={idx}>
              <path
                d={slice.path}
                fill={slice.color}
                stroke="white"
                strokeWidth="2"
                style={{ cursor: 'pointer', transition: 'opacity 0.3s' }}
                className="pie-slice"
                onMouseEnter={(e) => {
                  (e.currentTarget as SVGPathElement).style.opacity = '0.8';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as SVGPathElement).style.opacity = '1';
                }}
              />
            </g>
          ))}
        </svg>

        <div className="pie-chart-legend">
          {slices.map((slice, idx) => (
            <div key={idx} className="legend-item">
              <div
                className="legend-color"
                style={{ backgroundColor: slice.color }}
              ></div>
              <div className="legend-text">
                <span className="legend-label">{slice.label}</span>
                <span className="legend-value">
                  {slice.percentage}% ({data[idx].value})
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
