import { MemberStatus, MemberType } from "../enum/member.enum";
import mongoose, { Types } from "mongoose";
import { string } from "mongoose";
import { Request } from "express";

export interface Member {
  _id: string;
  memberNick: string;
  memberPhone: string;
  memberPassword?: string;
  memberType: MemberType;
  memberStatus: MemberStatus;
  memberAddress?: string;
  memberDescription?: string;
  memberImage?: string;
  memberPoints: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface MemberInput {
  memberType?: MemberType;
  memberStatus?: MemberStatus;
  memberNick: string;
  memberPhone: string;
  memberPassword: string;
  memberAddress?: string;
  memberImage?: string;
  memberDescription?: string;
  memberPoints?: string;
}

export interface LoginInput {
  memberNick: string;
  memberPassword: string;
}

export interface MemberUpdateInput {
  _id: string;
  memberNick?: string;
  memberPhone?: string;
  memberPassword?: string;
  memberStatus?: MemberStatus;
  memberAddress?: string;
  memberDescription?: string;
  memberImage?: string;
}

export interface ExtendedRequest extends Request {
  member: Member;
  file?: Express.Multer.File;
  files?: Express.Multer.File[];
}
