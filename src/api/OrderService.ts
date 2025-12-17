import { serverApi } from '../libs/config';
import axios from 'axios';
import { Order, OrderInquiry, OrderInput, OrderResponse } from '../libs/types/order';

class OrderService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async createOrder(input: OrderInput): Promise<Order> {
    try {
      const url = `${this.path}/order/create`;
      const result = await axios.post(url, input, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log('Error, createOrder:', err);
      throw err;
    }
  }

  public async getMyOrders(input: OrderInquiry): Promise<OrderResponse> {
    try {
      let url = `${this.path}/order/my-orders?page=${input.page}&limit=${input.limit}`;
      if (input.orderStatus) url += `&orderStatus=${input.orderStatus}`;
      if (input.search) url += `&search=${input.search}`;

      const result = await axios.get(url, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log('Error, getMyOrders:', err);
      throw err;
    }
  }

  public async getOrderById(orderId: string): Promise<Order> {
    try {
      const url = `${this.path}/order/${orderId}`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log('Error, getOrderById:', err);
      throw err;
    }
  }
}

export default OrderService;