import API from "../api/axios";

export const getMyBadges =
  async () => {
    const response =
      await API.get(
        "/badges/me"
      );

    return response.data.badges;
  };