"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import z from "zod";
import { createBlogSchema } from "../schemas/blog.schema";
import { db } from "@/db/db";
import { blogSchema } from "@/db/schemas/blog.schema";
import { revalidatePath } from "next/cache";

export const createBlog = async (
  blogData: z.infer<typeof createBlogSchema>,
) => {
  const session = await auth.api.getSession({ headers: await headers() });

  console.log(session);
  if (!session) {
    return { success: false, error: "You must be logged in to create a blog." };
  }
  const parsedData = createBlogSchema.safeParse(blogData);
  if (!parsedData.success) {
    return {
      success: false,
      error: parsedData.error.issues[0].message,
      message: "Invalid blog fields",
    };
  }
  try {
    const newBlog = await db
      .insert(blogSchema)
      .values({
        title: parsedData.data.title,
        description: parsedData.data.description,
        content: parsedData.data.content,
        authorId: session.user.id,
      })
      .returning();
    revalidatePath("/");
    return { success: true, message: "blog has been added", blog: newBlog };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error";
    console.error("createBlog failed:", error);
    return {
      success: false,
      message: "Internal server Error",
      error: message,
    };
  }
};
