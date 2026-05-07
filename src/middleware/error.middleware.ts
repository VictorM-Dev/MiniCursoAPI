import type { NextFunction, Request, Response } from "express";
import AppError from "./error/appError.js";

export function errorMiddleware(
  e: Error,
  req: Request,
  res: Response,
  next: NextFunction){
    if(e instanceof AppError) {
      return res.status(e.code).json({
        message: e.message
      });
    }
    return res.status(500).json({
      message: "Deu muito errado",
    });
}