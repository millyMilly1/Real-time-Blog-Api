import { Router } from "express";
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  publishPost,
} from "../controllers/postController";
import { authenticate } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", authenticate, createPost);
router.get("/", getPosts);
router.get("/:id", getPostById);
router.patch("/:id", authenticate, updatePost);
router.delete("/:id", authenticate, deletePost);
router.post("/:id/publish", authenticate, publishPost);

export default router;
