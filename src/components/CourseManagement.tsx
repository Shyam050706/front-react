import { useState } from 'react';
import type { Course } from '../types';

export default function CourseManagement() {
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('courses');
    return saved ? JSON.parse(saved) : [];
  });

  const [newCourse, setNewCourse] = useState({
    name: '',
    instructor: '',
    semester: '',
  });

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newCourse.name.trim() || !newCourse.instructor.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    const course: Course = {
      id: Date.now().toString(),
      name: newCourse.name,
      instructor: newCourse.instructor,
      semester: newCourse.semester,
    };

    const updated = [...courses, course];
    setCourses(updated);
    localStorage.setItem('courses', JSON.stringify(updated));

    setNewCourse({
      name: '',
      instructor: '',
      semester: '',
    });

    alert('Course added successfully!');
  };

  const handleDeleteCourse = (id: string) => {
    const updated = courses.filter((c) => c.id !== id);
    setCourses(updated);
    localStorage.setItem('courses', JSON.stringify(updated));
  };

  return (
    <div className="course-management">
      <div className="add-course-form">
        <h3>Add New Course</h3>
        <form onSubmit={handleAddCourse}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Course Name *</label>
              <input
                id="name"
                type="text"
                value={newCourse.name}
                onChange={(e) =>
                  setNewCourse((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Enter course name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="instructor">Instructor *</label>
              <input
                id="instructor"
                type="text"
                value={newCourse.instructor}
                onChange={(e) =>
                  setNewCourse((prev) => ({
                    ...prev,
                    instructor: e.target.value,
                  }))
                }
                placeholder="Enter instructor name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="semester">Semester</label>
              <select
                id="semester"
                value={newCourse.semester}
                onChange={(e) =>
                  setNewCourse((prev) => ({ ...prev, semester: e.target.value }))
                }
              >
                <option value="">Select semester</option>
                <option value="Fall 2024">Fall 2024</option>
                <option value="Spring 2025">Spring 2025</option>
                <option value="Summer 2025">Summer 2025</option>
              </select>
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Add Course
          </button>
        </form>
      </div>

      <div className="courses-list">
        <h3>Courses ({courses.length})</h3>
        {courses.length === 0 ? (
          <div className="no-courses">
            <p>No courses added yet. Add your first course above.</p>
          </div>
        ) : (
          <div className="course-cards">
            {courses.map((course) => (
              <div key={course.id} className="course-card">
                <div className="course-card-content">
                  <h4>{course.name}</h4>
                  <p className="instructor">👨‍🏫 {course.instructor}</p>
                  {course.semester && (
                    <p className="semester">📅 {course.semester}</p>
                  )}
                </div>
                <button
                  onClick={() => handleDeleteCourse(course.id)}
                  className="delete-btn"
                  title="Delete course"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
