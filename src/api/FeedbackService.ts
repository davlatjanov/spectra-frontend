import { serverApi } from "../libs/config";
import axios from "axios";
import { Feedback, FeedbackInquiry } from "../libs/types/feedback";

interface FeedbackResponse {
  data: Feedback[];
  metaData: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

interface FeedbackInput {
  productId: string;
  message: string;
}

class FeedbackService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async createFeedback(input: FeedbackInput): Promise<Feedback> {
    try {
      const url = `${this.path}/feedback/create`;
      const result = await axios.post(url, input, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, createFeedback:", err);
      throw err;
    }
  }

  public async getMyFeedback(input: FeedbackInquiry): Promise<FeedbackResponse> {
    try {
      const url = `${this.path}/feedback/my-feedback?page=${input.page}&limit=${input.limit}`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, getMyFeedback:", err);
      throw err;
    }
  }

  public async getProductFeedback(
    productId: string,
    page: number = 1,
    limit: number = 10
  ): Promise<FeedbackResponse> {
    try {
      const url = `${this.path}/feedback/product/${productId}?page=${page}&limit=${limit}`;
      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, getProductFeedback:", err);
      throw err;
    }
  }
}

export default FeedbackService;