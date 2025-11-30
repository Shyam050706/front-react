export interface Course {
  id: string;
  name: string;
  instructor: string;
  semester: string;
}

export interface Feedback {
  id: string;
  courseId: string;
  studentName: string;
  rating: number;
  comment: string;
  category: 'course' | 'instructor' | 'service';
  submittedAt: Date;
}

export interface FeedbackForm {
  courseName: string;
  instructorName: string;
  overallRating: number;
  courseContent: number;
  teachingQuality: number;
  comment: string;
  category: 'course' | 'instructor' | 'service';
}

export interface FeedbackStats {
  averageRating: number;
  totalFeedback: number;
  categoryBreakdown: Record<string, number>;
}
