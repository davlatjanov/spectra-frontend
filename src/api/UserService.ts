import { serverApi } from "../libs/config";
import axios from "axios";
import { Member, MemberUpdateInput } from "../libs/types/member";

class UserService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async getProfile(): Promise<Member> {
    try {
      const url = `${this.path}/user/profile`;
      const result = await axios.get(url, { withCredentials: true });

      const member: Member = result.data;

      // Update localStorage
      localStorage.setItem("memberData", JSON.stringify(member));

      return member;
    } catch (err) {
      console.log("Error, getProfile:", err);
      throw err;
    }
  }

  public async updateProfile(input: MemberUpdateInput): Promise<Member> {
    try {
      const formData = new FormData();

      // Add all fields to formData
      if (input.memberNick) formData.append("memberNick", input.memberNick);
      if (input.memberPhone) formData.append("memberPhone", input.memberPhone);
      if (input.memberAddress)
        formData.append("memberAddress", input.memberAddress);
      if (input.memberDescription)
        formData.append("memberDescription", input.memberDescription);

      // Handle image upload if exists
      if (input.memberImage && typeof input.memberImage !== "string") {
        formData.append("memberImage", input.memberImage);
      }

      const url = `${this.path}/user/profile`;
      const result = await axios.put(url, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const member = result.data;
      localStorage.setItem("memberData", JSON.stringify(member));

      return member;
    } catch (err) {
      console.log("Error, updateProfile:", err);
      throw err;
    }
  }
}

export default UserService;
