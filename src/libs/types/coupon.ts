// libs/types/coupon.ts

import { CouponType } from "../enum/coupon.enum";

export interface Coupon {
  _id: string;
  couponCode: string;
  couponType: CouponType;
  couponValue: number;
  minOrderAmount: number;
  maxDiscount?: number;
  validFrom: Date;
  validUntil: Date;
  maxUses: number;
  usedCount: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CouponInput {
  couponCode: string;
  couponType: CouponType;
  couponValue: number;
  minOrderAmount?: number;
  maxDiscount?: number;
  validFrom: Date;
  validUntil: Date;
  maxUses?: number;
  isActive?: boolean;
}

export interface CouponUpdate {
  couponCode?: string;
  couponType?: CouponType;
  couponValue?: number;
  minOrderAmount?: number;
  maxDiscount?: number;
  validFrom?: Date;
  validUntil?: Date;
  maxUses?: number;
  isActive?: boolean;
}

export interface CouponValidation {
  success: boolean;
  message?: string;
  discount?: number;
  finalAmount?: number;
  couponId?: string;
}
