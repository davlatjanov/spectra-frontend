import { serverApi } from "../libs/config";
import axios from "axios";
import { Message, MessageInquiry } from "../libs/types/message";

interface MessageResponse {
  data: Message[];
  metaData: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

interface MessageInput {
  receiverId: string;
  message: string;
}

class MessageService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async sendMessage(input: MessageInput): Promise<Message> {
    try {
      // For users, they send message to admin
      const url = `${this.path}/message/create`;
      const result = await axios.post(url, input, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, sendMessage:", err);
      throw err;
    }
  }

  public async getMyMessages(input: MessageInquiry): Promise<MessageResponse> {
    try {
      let url = `${this.path}/message/my-messages?page=${input.page}&limit=${input.limit}`;
      if (input.messageStatus) url += `&messageStatus=${input.messageStatus}`;

      const result = await axios.get(url, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, getMyMessages:", err);
      throw err;
    }
  }

  public async getMessageById(messageId: string): Promise<Message> {
    try {
      const url = `${this.path}/message/${messageId}`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, getMessageById:", err);
      throw err;
    }
  }
}

export default MessageService;