// libs/types/dashboard.ts

import { Order } from "./order";
import { Product } from "./product";

export interface OrderStats {
  PENDING: number;
  PROCESS: number;
  SHIPPED: number;
  DELIVERED: number;
  CANCELLED: number;
}

export interface SalesChartData {
  _id: string; // Date in format "YYYY-MM-DD"
  revenue: number;
  count: number;
}

export interface PendingActions {
  newMessages: number;
  pendingOrders: number;
  lowStock: number;
}

export interface DashboardStatistics {
  // Stat Cards
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;

  // Order Status Breakdown
  orderStats: OrderStats;
  pendingOrders: number;

  // Lists
  recentOrders: Order[];
  lowStockProducts: Product[];
  topProducts: Product[];
  recentMessages: any[];

  // Additional Stats
  activeUsers: number;
  salesChartData: SalesChartData[];

  // Pending Actions Count
  pendingActions: PendingActions;
}
