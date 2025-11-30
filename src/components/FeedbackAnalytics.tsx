import { useFeedbackStorage } from '../hooks/useFeedbackStorage';
import BarChart from './BarChart';
import PieChart from './PieChart';

export default function FeedbackAnalytics() {
  const { getFeedback } = useFeedbackStorage();
  const allFeedback = getFeedback();

  if (allFeedback.length === 0) {
    return (
      <div className="no-data">
        <p>No feedback data available yet.</p>
      </div>
    );
  }

  const categoryStats = allFeedback.reduce(
    (acc, f) => {
      const cat = f.category;
      if (!acc[cat]) {
        acc[cat] = { count: 0, total: 0 };
      }
      acc[cat].count += 1;
      acc[cat].total += f.rating;
      return acc;
    },
    {} as Record<string, { count: number; total: number }>
  );

  const ratingDistribution = allFeedback.reduce(
    (acc, f) => {
      acc[f.rating] = (acc[f.rating] || 0) + 1;
      return acc;
    },
    {} as Record<number, number>
  );

  const overallAverage =
    allFeedback.reduce((sum, f) => sum + f.rating, 0) / allFeedback.length;

  return (
    <div className="analytics-dashboard">
      <div className="stats-grid">
        <div className="stat-box">
          <h4>Total Responses</h4>
          <p className="big-number">{allFeedback.length}</p>
        </div>
        <div className="stat-box">
          <h4>Average Rating</h4>
          <p className="big-number">{overallAverage.toFixed(2)}</p>
        </div>
        <div className="stat-box">
          <h4>Highest Rated</h4>
          <p className="big-number">
            {Math.max(...allFeedback.map((f) => f.rating))}
          </p>
        </div>
        <div className="stat-box">
          <h4>Lowest Rated</h4>
          <p className="big-number">
            {Math.min(...allFeedback.map((f) => f.rating))}
          </p>
        </div>
      </div>

      <div className="analytics-section">
        <h3>Rating Distribution</h3>
        <div className="charts-grid">
          <div className="chart-wrapper">
            <BarChart
              title="Rating Count Distribution"
              data={[5, 4, 3, 2, 1].map((rating) => ({
                label: `${rating} ⭐`,
                value: ratingDistribution[rating] || 0,
                color: ['#10b981', '#3b82f6', '#f59e0b', '#ef5350', '#dc2626'][5 - rating],
              }))}
              horizontal
            />
          </div>
          <div className="chart-wrapper">
            <PieChart
              title="Rating Distribution Pie"
              data={[5, 4, 3, 2, 1].map((rating) => ({
                label: `${rating} Stars`,
                value: ratingDistribution[rating] || 0,
                color: ['#10b981', '#3b82f6', '#f59e0b', '#ef5350', '#dc2626'][5 - rating],
              }))}
            />
          </div>
        </div>
      </div>

      <div className="analytics-section">
        <h3>Performance by Category</h3>
        <div className="charts-grid">
          <div className="chart-wrapper">
            <BarChart
              title="Average Rating by Category"
              data={Object.entries(categoryStats).map(([category, stats]) => ({
                label:
                  category === 'course'
                    ? 'Course'
                    : category === 'instructor'
                      ? 'Instructor'
                      : 'Service',
                value: parseFloat((stats.total / stats.count).toFixed(2)),
                color: ['#667eea', '#764ba2', '#f093fb'][Object.keys(categoryStats).indexOf(category)],
              }))}
            />
          </div>
          <div className="chart-wrapper">
            <PieChart
              title="Feedback by Category"
              data={Object.entries(categoryStats).map(([category, stats]) => ({
                label:
                  category === 'course'
                    ? 'Course'
                    : category === 'instructor'
                      ? 'Instructor'
                      : 'Service',
                value: stats.count,
                color: ['#667eea', '#764ba2', '#f093fb'][Object.keys(categoryStats).indexOf(category)],
              }))}
            />
          </div>
        </div>
        <div className="category-breakdown">
          {Object.entries(categoryStats).map(([category, stats]) => {
            const average = stats.total / stats.count;
            const categoryLabel =
              category === 'course'
                ? 'Course Content'
                : category === 'instructor'
                  ? 'Instructor Quality'
                  : 'Institutional Services';

            return (
              <div key={category} className="category-stat">
                <div className="category-info">
                  <h4>{categoryLabel}</h4>
                  <p>
                    {stats.count} responses • Average: {average.toFixed(2)}/5
                  </p>
                </div>
                <div className="performance-bar">
                  <div className="performance-fill" 
                       style={{ width: `${(average / 5) * 100}%` }}>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="analytics-section">
        <h3>Recent Feedback Summary</h3>
        <div className="feedback-summary">
          {allFeedback
            .slice()
            .reverse()
            .slice(0, 10)
            .map((feedback, idx) => (
              <div key={feedback.id} className="feedback-summary-item">
                <div className="summary-left">
                  <span className="summary-number">#{idx + 1}</span>
                  <div className="summary-info">
                    <strong>
                      {feedback.category === 'course'
                        ? 'Course'
                        : feedback.category === 'instructor'
                          ? 'Instructor'
                          : 'Service'}
                    </strong>
                    {feedback.comment && (
                      <p>{feedback.comment.substring(0, 50)}...</p>
                    )}
                  </div>
                </div>
                <div className="summary-right">
                  <span className="rating-badge">
                    {feedback.rating} / 5
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
