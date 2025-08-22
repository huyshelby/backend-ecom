import { Router } from "express";
import auth from "./auth.route";
import user from "./user.route";
import admin from "./admin.route";

const router = Router();
router.use("/auth", auth);
router.use("/users", user);
router.use("/admin", admin);
export default router;
