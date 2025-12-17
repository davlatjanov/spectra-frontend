import { string } from "mongoose";

export interface Feedback {
  _id: string;
  memberId: string;
  productId: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FeedbackInquiry {
  page: number;
  limit: number;
  productId?: string;
  memberId?: string;
}
