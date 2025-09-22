import { Router } from "express";
import UserController from "../Controller/UserController.js";
import { authenticate } from "../middleware/auth.js";

const authRouter = Router();

authRouter.get("/", authenticate, UserController.getUsers);
authRouter.post("/sign-up", UserController.signUp);
authRouter.post("/sign-in", UserController.signIn);

export default authRouter;
