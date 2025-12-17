import { OrderStatus } from "../enum/order.enum";

export interface Order {
  _id: string;
  orderTotal: number;
  orderDelivery: number;
  orderStatus: OrderStatus;
  memberId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  _id: string;
  itemQuantity: number;
  itemPrice: number;
  orderId: string;
  productId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderUpdateInput {
  _id: string;
  orderStatus: OrderStatus;
}

export interface OrderInquiry {
  page: number;
  limit: number;
  orderStatus?: OrderStatus;
  search?: any;
}
export interface OrderResponse {
  data: Order[];
  metaData: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface OrderInput {
  orderTotal: number;
  orderDelivery: number;
  orderAddress?: string;
  orderItems: {
    productId: string;
    itemQuantity: number;
    itemPrice: number;
  }[];
}
