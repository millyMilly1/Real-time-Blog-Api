import "express";

declare global {
  namespace Express {
    interface Request {
      user?: { userId: number; email: string };
    }
  }
}

export {}; // ensures it's treated as a module
