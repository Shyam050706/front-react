import { useState, useCallback } from 'react';
import type { Feedback } from '../types';

export const useFeedbackStorage = () => {
  const [feedbackList, setFeedbackList] = useState<Feedback[]>(() => {
    const saved = localStorage.getItem('feedbackList');
    return saved ? JSON.parse(saved) : [];
  });

  const addFeedback = useCallback((feedback: Omit<Feedback, 'id'>) => {
    const newFeedback: Feedback = {
      ...feedback,
      id: Date.now().toString(),
    };
    setFeedbackList((prev) => {
      const updated = [...prev, newFeedback];
      localStorage.setItem('feedbackList', JSON.stringify(updated));
      return updated;
    });
    return newFeedback;
  }, []);

  const getFeedback = useCallback(
    (courseId?: string) => {
      if (courseId) {
        return feedbackList.filter((f) => f.courseId === courseId);
      }
      return feedbackList;
    },
    [feedbackList]
  );

  const deleteFeedback = useCallback((feedbackId: string) => {
    setFeedbackList((prev) => {
      const updated = prev.filter((f) => f.id !== feedbackId);
      localStorage.setItem('feedbackList', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return {
    feedbackList,
    addFeedback,
    getFeedback,
    deleteFeedback,
  };
};
