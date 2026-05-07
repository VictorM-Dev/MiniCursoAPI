import express from "express";
import userRouter from "./router/user.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";

const  server = express();

server.use(express.json());
server.use(userRouter);
server.use(errorMiddleware);

server.listen(3000, ()=>{
  console.log("Server on: http://localhost:3000");
});