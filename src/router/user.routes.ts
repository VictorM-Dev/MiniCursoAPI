import { Router } from "express";
import type User from "../entity/user.js";
import { UserRepository } from "../repository/user.repository.js";
import UserService from "../service/user.service.js";
import UserController from "../controller/user.controller.js";

const userRouter = Router();

const database: User[] = [];
const userReppository = new UserRepository(database);
const userService = new UserService(userReppository);
const userController = new UserController(userService);

userRouter.post("/user/create", (req, res)=>{
  return userController.createUser(req, res);
})

export default userRouter;