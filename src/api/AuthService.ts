import { serverApi } from "../libs/config";
import axios from "axios";
import { LoginInput, MemberInput, Member } from "../libs/types/member";

class AuthService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async signup(input: MemberInput): Promise<Member> {
    try {
      const url = `${this.path}/member/signup`;
      const result = await axios.post(url, input, { withCredentials: true });

      const member: Member = result.data.member;
      const token: string = result.data.accessToken;

      // Store in localStorage if needed
      if (member) {
        localStorage.setItem("memberData", JSON.stringify(member));
        localStorage.setItem("accessToken", token);
      }

      return member;
    } catch (err) {
      console.log("Error, signup:", err);
      throw err;
    }
  }

  public async login(loginInput: LoginInput): Promise<Member> {
    try {
      const url = `${this.path}/member/login`;
      const result = await axios.post(url, loginInput, {
        withCredentials: true,
      });

      const member: Member = result.data.member;
      const token: string = result.data.accessToken;

      if (member) {
        localStorage.setItem("memberData", JSON.stringify(member));
        localStorage.setItem("accessToken", token);
      }

      return member;
    } catch (err) {
      console.log("Error, login:", err);
      throw err;
    }
  }

  public async logout(): Promise<void> {
    try {
      localStorage.removeItem("memberData");
      localStorage.removeItem("accessToken");

      // Optional: Call backend logout if you have it
      // const url = `${this.path}/member/logout`;
      // await axios.post(url, {}, { withCredentials: true });
    } catch (err) {
      console.log("Error, logout:", err);
      throw err;
    }
  }
}

export default AuthService;
