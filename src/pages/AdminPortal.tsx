import { useState } from 'react';
import '../styles/AdminPortal.css';
import FeedbackForm from '../components/FeedbackForm';
import FeedbackAnalytics from '../components/FeedbackAnalytics';
import CourseManagement from '../components/CourseManagement';

type AdminTab = 'forms' | 'analytics' | 'courses';

export default function AdminPortal() {
  const [activeTab, setActiveTab] = useState<AdminTab>('forms');

  return (
    <div className="admin-portal">
      <div className="admin-tabs">
        <button
          className={`tab-button ${activeTab === 'forms' ? 'active' : ''}`}
          onClick={() => setActiveTab('forms')}
        >
          📋 Feedback Forms
        </button>
        <button
          className={`tab-button ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          📊 Analytics
        </button>
        <button
          className={`tab-button ${activeTab === 'courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('courses')}
        >
          🎓 Courses
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'forms' && (
          <div className="tab-content">
            <h2>Create Feedback Form</h2>
            <FeedbackForm isAdmin={true} />
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="tab-content">
            <h2>Feedback Analytics</h2>
            <FeedbackAnalytics />
          </div>
        )}

        {activeTab === 'courses' && (
          <div className="tab-content">
            <h2>Course Management</h2>
            <CourseManagement />
          </div>
        )}
      </div>
    </div>
  );
}
