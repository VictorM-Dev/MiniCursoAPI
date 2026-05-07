import type { Request, Response } from "express";
import type UserService from "../service/user.service.js";
import User from "../entity/user.js";

export default class UserController{
  constructor(private readonly userService: UserService){}

  createUser(req: Request, res: Response): Response{
    const user = req.body;
    const createUser = new User(user.id, user.name, user.age);
    const dataUser = this.userService.createUser(createUser);
    return res.json(dataUser);
  }

}