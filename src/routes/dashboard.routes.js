import express from "express";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", verifyToken, (req, res) => {
  res.json({ msg: "Bienvenido al dashboard!", userId: req.userId });
});

export default router;
