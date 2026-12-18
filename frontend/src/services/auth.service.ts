
import API from "./api";
import type { User } from "../types";

export const authService = {
  async getMe(): Promise<User> {
    const response = await API.get("/auth/me");
    return response.data.user;
  },

  async logout() {
    await API.post("/auth/logout");
  },

  googleLogin() {
    window.location.href =
      `${API.defaults.baseURL}/auth/google`;
  },
};
