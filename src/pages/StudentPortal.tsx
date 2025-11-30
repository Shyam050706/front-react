import { useState } from 'react';
import '../styles/StudentPortal.css';
import StudentFeedbackForm from '../components/StudentFeedbackForm';
import FeedbackResults from '../components/FeedbackResults';

type StudentTab = 'submit' | 'results';

export default function StudentPortal() {
  const [activeTab, setActiveTab] = useState<StudentTab>('submit');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const handleFeedbackSubmitted = () => {
    setFeedbackSubmitted(true);
    setTimeout(() => setFeedbackSubmitted(false), 3000);
  };

  return (
    <div className="student-portal">
      <div className="student-tabs">
        <button
          className={`tab-button ${activeTab === 'submit' ? 'active' : ''}`}
          onClick={() => setActiveTab('submit')}
        >
          ✍️ Submit Feedback
        </button>
        <button
          className={`tab-button ${activeTab === 'results' ? 'active' : ''}`}
          onClick={() => setActiveTab('results')}
        >
          📈 View Results
        </button>
      </div>

      <div className="student-content">
        {feedbackSubmitted && (
          <div className="success-message">
            ✓ Feedback submitted successfully!
          </div>
        )}

        {activeTab === 'submit' && (
          <div className="tab-content">
            <h2>Submit Your Feedback</h2>
            <p className="subtitle">Help us improve by sharing your feedback on courses and instructors</p>
            <StudentFeedbackForm onSubmit={handleFeedbackSubmitted} />
          </div>
        )}

        {activeTab === 'results' && (
          <div className="tab-content">
            <h2>Feedback Results</h2>
            <FeedbackResults />
          </div>
        )}
      </div>
    </div>
  );
}
