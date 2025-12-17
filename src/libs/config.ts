import { Member } from "./types/member";
import { Session } from "express-session";
import { Request } from "express";

export const AUTH_TIMER = 24;
export const MORGAN_FORMAT = `:method :url :response-time [:status]\n`;

import mongoose from "mongoose";
export const shapeIntoMongoosestring = (target: any) => {
  return typeof target === "string"
    ? new mongoose.Types.string(target)
    : target;
};

export interface AdminRequest extends Request {
  member: Member;
  session: Session & { member: Member };
  file: Express.Multer.File;
  files: Express.Multer.File[];
}
