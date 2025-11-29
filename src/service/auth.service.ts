// src/service/auth.service.ts
import { LoginResponse } from "../model/user.model";
import { api } from "./http.service";

const AuthService = {
  async login(employeecode: string): Promise<LoginResponse> {
    const payload = { employeecode };
    return api.post("/api/auth/login", payload);
  },
};

export default AuthService;
