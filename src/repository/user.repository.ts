import type User from "../entity/user.js";

export class UserRepository{
  constructor(private readonly UserDatabase: User[]){}

  createUser(user: User): User{
    this.UserDatabase.push(user);
    return user;
  }

  findUser(id?:string): User | User[] | undefined{
    if(id){
      const dataUser = this.UserDatabase.find(
        (u) => u.id === id
      );
      return dataUser;
    }
    return this.UserDatabase;
  }

  updateUser(user: User, dataUser: User): User{
    Object.assign(dataUser, user);
    return user;
  }

  deleteUser(id:string){
    const dataUser = this.UserDatabase.filter(
      (u) => {u.id === id}
    );
  }
}