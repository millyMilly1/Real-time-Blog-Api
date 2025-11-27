import { Request, Response } from "express";
import prisma from "../prismaClient";

// Create Post ✔ already working
export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "Title and content required" });
    }

    if (!req.user) return res.status(401).json({ error: "Unauthorized" });

    const post = await prisma.post.create({
      data: { title, content, authorId: req.user.userId },
    });

    res.status(201).json({ message: "Post created", post });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get all posts ✅
export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true },
      orderBy: { createdAt: "desc" },
    });

    res.json({ count: posts.length, posts });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get single post ✅
export const getPostById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const post = await prisma.post.findUnique({
      where: { id },
      include: { author: true, comments: true },
    });

    if (!post) return res.status(404).json({ error: "Post not found" });

    res.json(post);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update post ✅
export const updatePost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });

    const { title, content } = req.body;
    const post = await prisma.post.update({
      where: { id, authorId: req.user.userId },
      data: { title, content },
    });

    res.json({ message: "Post updated", post });
  } catch (error) {
    res.status(404).json({ error: "Post not found or not yours" });
  }
};

// Delete post ✅
export const deletePost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });

    await prisma.post.delete({
      where: { id, authorId: req.user.userId },
    });

    res.json({ message: "Post deleted" });
  } catch (error) {
    res.status(404).json({ error: "Post not found or not yours" });
  }
};

// Publish post ✅
export const publishPost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });

    const post = await prisma.post.update({
      where: { id, authorId: req.user.userId },
      data: { published: true },
    });

    res.json({ message: "Post published", post });
  } catch (error) {
    res.status(404).json({ error: "Post not found or not yours" });
  }
};
