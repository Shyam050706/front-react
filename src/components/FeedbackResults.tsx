import { useFeedbackStorage } from '../hooks/useFeedbackStorage';
import BarChart from './BarChart';
import PieChart from './PieChart';

export default function FeedbackResults() {
  const { getFeedback } = useFeedbackStorage();
  const allFeedback = getFeedback();

  if (allFeedback.length === 0) {
    return (
      <div className="no-results">
        <p>No feedback submitted yet. Submit your first feedback to see results!</p>
      </div>
    );
  }

  const categoryStats = allFeedback.reduce(
    (acc, f) => {
      const cat = f.category;
      if (!acc[cat]) {
        acc[cat] = {
          total: 0,
          sum: 0,
          feedbacks: [],
        };
      }
      acc[cat].total += 1;
      acc[cat].sum += f.rating;
      acc[cat].feedbacks.push(f);
      return acc;
    },
    {} as Record<
      string,
      { total: number; sum: number; feedbacks: typeof allFeedback }
    >
  );

  const overallAverage =
    allFeedback.reduce((sum, f) => sum + f.rating, 0) / allFeedback.length;

  return (
    <div className="feedback-results">
      <div className="stats-overview">
        <div className="stat-card">
          <h3>Total Feedback</h3>
          <p className="stat-value">{allFeedback.length}</p>
        </div>
        <div className="stat-card">
          <h3>Average Rating</h3>
          <p className="stat-value">{overallAverage.toFixed(2)}/5.0</p>
        </div>
      </div>

      <div className="charts-section">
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
                value: parseFloat((stats.sum / stats.total).toFixed(2)),
                color: ['#667eea', '#764ba2', '#f093fb'][Object.keys(categoryStats).indexOf(category)],
              }))}
            />
          </div>
          <div className="chart-wrapper">
            <PieChart
              title="Feedback Distribution by Category"
              data={Object.entries(categoryStats).map(([category, stats]) => ({
                label:
                  category === 'course'
                    ? 'Course'
                    : category === 'instructor'
                      ? 'Instructor'
                      : 'Service',
                value: stats.total,
                color: ['#667eea', '#764ba2', '#f093fb'][Object.keys(categoryStats).indexOf(category)],
              }))}
            />
          </div>
        </div>
      </div>

      <div className="category-stats">
        <h3>Feedback by Category</h3>
        {Object.entries(categoryStats).map(([category, stats]) => {
          const average = stats.sum / stats.total;
          const categoryLabel =
            category === 'course'
              ? 'Course Content'
              : category === 'instructor'
                ? 'Instructor Quality'
                : 'Institutional Services';

          return (
            <div key={category} className="category-card">
              <div className="category-header">
                <h4>{categoryLabel}</h4>
                <span className="badge">{stats.total} responses</span>
              </div>
              <div className="category-stats-details">
                <div className="rating-bar">
                  <div className="bar-background">
                    <div
                      className="bar-fill"
                      style={{ width: `${(average / 5) * 100}%` }}
                    ></div>
                  </div>
                  <span className="rating">{average.toFixed(2)}/5</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="all-feedback">
        <h3>Recent Feedback</h3>
        <div className="feedback-list">
          {allFeedback
            .slice()
            .reverse()
            .map((feedback, idx) => (
              <div key={feedback.id} className="feedback-item">
                <div className="feedback-header">
                  <span className="feedback-number">#{allFeedback.length - idx}</span>
                  <span className="rating-stars">
                    {'⭐'.repeat(Math.round(feedback.rating))}
                  </span>
                </div>
                {feedback.comment && (
                  <p className="feedback-comment">{feedback.comment}</p>
                )}
                <div className="feedback-meta">
                  <small>{new Date(feedback.submittedAt).toLocaleDateString()}</small>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
