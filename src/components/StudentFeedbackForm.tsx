import { useState } from 'react';
import { useFeedbackStorage } from '../hooks/useFeedbackStorage';
import type { Feedback } from '../types';

interface StudentFeedbackFormProps {
  onSubmit?: () => void;
}

export default function StudentFeedbackForm({ onSubmit }: StudentFeedbackFormProps) {
  const { addFeedback } = useFeedbackStorage();
  const [formData, setFormData] = useState({
    courseName: '',
    instructorName: '',
    overallRating: 5,
    courseContent: 5,
    teachingQuality: 5,
    comment: '',
    category: 'course' as 'course' | 'instructor' | 'service',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: ['overallRating', 'courseContent', 'teachingQuality'].includes(name)
        ? parseInt(value)
        : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const feedback: Omit<Feedback, 'id'> = {
      courseId: `${formData.courseName}-${Date.now()}`,
      studentName: 'Anonymous Student',
      rating: formData.overallRating,
      comment: formData.comment,
      category: formData.category,
      submittedAt: new Date(),
    };

    addFeedback(feedback);

    setFormData({
      courseName: '',
      instructorName: '',
      overallRating: 5,
      courseContent: 5,
      teachingQuality: 5,
      comment: '',
      category: 'course',
    });

    onSubmit?.();
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="courseName">Course Name *</label>
          <input
            id="courseName"
            type="text"
            name="courseName"
            value={formData.courseName}
            onChange={handleChange}
            placeholder="Enter course name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="instructorName">Instructor Name *</label>
          <input
            id="instructorName"
            type="text"
            name="instructorName"
            value={formData.instructorName}
            onChange={handleChange}
            placeholder="Enter instructor name"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="category">Feedback Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="course">Course Content</option>
            <option value="instructor">Instructor Quality</option>
            <option value="service">Institutional Services</option>
          </select>
        </div>
      </div>

      <div className="rating-section">
        <h3>Rate Your Experience</h3>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="overallRating">Overall Rating *</label>
            <div className="rating-input">
              <input
                id="overallRating"
                type="range"
                name="overallRating"
                min="1"
                max="5"
                value={formData.overallRating}
                onChange={handleChange}
              />
              <span className="rating-value">{formData.overallRating}/5</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="courseContent">Course Content Quality *</label>
            <div className="rating-input">
              <input
                id="courseContent"
                type="range"
                name="courseContent"
                min="1"
                max="5"
                value={formData.courseContent}
                onChange={handleChange}
              />
              <span className="rating-value">{formData.courseContent}/5</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="teachingQuality">Teaching Quality *</label>
            <div className="rating-input">
              <input
                id="teachingQuality"
                type="range"
                name="teachingQuality"
                min="1"
                max="5"
                value={formData.teachingQuality}
                onChange={handleChange}
              />
              <span className="rating-value">{formData.teachingQuality}/5</span>
            </div>
          </div>
        </div>
      </div>

      <div className="form-group full-width">
        <label htmlFor="comment">Comments & Suggestions</label>
        <textarea
          id="comment"
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          placeholder="Share your detailed feedback here... (optional)"
          rows={6}
        />
      </div>

      <button type="submit" className="submit-btn">
        Submit Feedback
      </button>
    </form>
  );
}
