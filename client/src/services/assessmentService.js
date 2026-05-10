import API from "../api/axios";


// GET ALL ASSESSMENTS
export const getAssessments =
  async () => {
    const response =
      await API.get(
        "/assessments"
      );

    return response.data.assessments;
  };


// GET QUESTIONS
export const getAssessmentQuestions =
  async (assessmentId) => {
    const response =
      await API.get(
        `/assessments/${assessmentId}/questions`
      );

    return response.data.questions;
  };


// SUBMIT ASSESSMENT
export const submitAssessment =
  async (
    assessmentId,
    answers
  ) => {
    const response =
      await API.post(
        `/assessments/${assessmentId}/submit`,
        {
          answers,
        }
      );

    return response.data.submission;
  };

export const getRecentAssessments =
  async () => {
    const response =
      await API.get(
        "/assessments"
      );

    return response.data.assessments;
  };