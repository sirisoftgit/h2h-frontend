// src/service/auth.service.ts
import { LoginResponse } from "../model/user.model";
import { api } from "./http.service";

const AuthService = {
  async login(employeecode: string,pwd:string): Promise<LoginResponse> {
    const base64EncodedString = btoa(pwd);
    const payload = {employeecode:employeecode,password:base64EncodedString};
    return api.post("/api/auth/login", payload);
  },
};

export default AuthService;
