import { string } from "mongoose";

export enum MessageStatus {
  PENDING = "PENDING",
  READ = "READ",
  ANSWERED = "ANSWERED",
}

export interface Message {
  _id: string;
  messageStatus: MessageStatus;
  messageSender: string;
  messageTitle: string;
  messageContent: string;
  messageReferId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface MessageInput {
  messageStatus: MessageStatus;
  messageSender: string;
  messageTitle: string;
  messageContent: string;
  messageReferId?: string;
}

export interface MessageInquiry {
  page: number;
  limit: number;
  messageStatus?: MessageStatus;
  order?: string;
}

export interface MessageUpdateInput {
  _id: string;
  messageStatus?: MessageStatus;
  messageContent?: string;
}
