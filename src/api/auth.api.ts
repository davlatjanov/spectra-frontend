import type { LoginInput, MemberInput } from "../libs/types/member";
import apiClient from "./client";

export const authApi = {
  // User login
  login: (data: LoginInput) => apiClient.post("/member/login", data),

  // User signup
  signup: (data: MemberInput) => apiClient.post("/member/signup", data),

  // Admin login (if needed)
  adminLogin: (data: LoginInput) => apiClient.post("/admin/login", data),
};
