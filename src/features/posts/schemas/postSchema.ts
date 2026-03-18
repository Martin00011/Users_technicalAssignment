// features/auth/schemas/loginSchema.ts
import { z } from "zod";

export const postSchema = z.object({
  title: z.string().trim().min(6, "Title must be at least 6 symbols!"),
  body: z.string().trim().min(10, "Body must be at least 10 symbols!"),
});
