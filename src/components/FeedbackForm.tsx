import { useState } from 'react';

export default function FeedbackForm({ isAdmin }: { isAdmin: boolean }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    questions: ['', '', ''],
    dueDate: '',
  });

  const [savedForms, setSavedForms] = useState<
    Array<{ id: string; title: string; description: string; createdAt: Date }>
  >(() => {
    const saved = localStorage.getItem('feedbackForms');
    return saved ? JSON.parse(saved) : [];
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleQuestionChange = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) => (i === index ? value : q)),
    }));
  };

  const addQuestion = () => {
    setFormData((prev) => ({
      ...prev,
      questions: [...prev.questions, ''],
    }));
  };

  const removeQuestion = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('Please enter a form title');
      return;
    }

    const newForm = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      createdAt: new Date(),
    };

    const updated = [...savedForms, newForm];
    setSavedForms(updated);
    localStorage.setItem('feedbackForms', JSON.stringify(updated));

    setFormData({
      title: '',
      description: '',
      questions: ['', '', ''],
      dueDate: '',
    });

    alert('Feedback form created successfully!');
  };

  const handleDeleteForm = (id: string) => {
    const updated = savedForms.filter((f) => f.id !== id);
    setSavedForms(updated);
    localStorage.setItem('feedbackForms', JSON.stringify(updated));
  };

  return (
    <div className="feedback-form-container">
      <form className="feedback-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Form Title *</label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Course Evaluation - Fall 2024"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Brief description of this feedback form"
            rows={3}
          />
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Due Date</label>
          <input
            id="dueDate"
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </div>

        <div className="questions-section">
          <h3>Questions</h3>
          {formData.questions.map((question, index) => (
            <div key={index} className="question-input-group">
              <div className="question-label">Question {index + 1}</div>
              <div className="question-input-row">
                <textarea
                  value={question}
                  onChange={(e) => handleQuestionChange(index, e.target.value)}
                  placeholder={`Enter question ${index + 1}`}
                  rows={2}
                />
                {formData.questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(index)}
                    className="remove-btn"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addQuestion}
            className="add-question-btn"
          >
            + Add Question
          </button>
        </div>

        <button type="submit" className="submit-btn">
          Create Form
        </button>
      </form>

      {isAdmin && (
        <div className="saved-forms">
          <h3>Created Forms ({savedForms.length})</h3>
          {savedForms.length === 0 ? (
            <p className="no-forms">No forms created yet</p>
          ) : (
            <div className="forms-list">
              {savedForms.map((form) => (
                <div key={form.id} className="form-card">
                  <div className="form-card-content">
                    <h4>{form.title}</h4>
                    {form.description && <p>{form.description}</p>}
                    <small>
                      Created: {new Date(form.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                  <button
                    onClick={() => handleDeleteForm(form.id)}
                    className="delete-btn"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
