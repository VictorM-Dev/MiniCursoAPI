import type User from "../entity/user.js";
import AppError from "../middleware/error/appError.js";
import type { UserRepository } from "../repository/user.repository.js";

export default class UserService{
  constructor(private readonly userRepository: UserRepository){};

  createUser(user: User): User{
    const dataUser = this.userRepository.findUser(user.id);
    if(dataUser){
      throw new AppError("Usuário já existe", 409);
    }
    return this.userRepository.createUser(user);
  }
}