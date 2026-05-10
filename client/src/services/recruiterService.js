import API from "../api/axios";

export const findCandidates =
  async (skills) => {
    const response =
      await API.post(
        "/recruiter/find-candidates",
        {
          skills,
        }
      );

    return response.data.candidates;
  };