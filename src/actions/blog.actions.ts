"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import z from "zod";
import { createBlogSchema } from "../schemas/blog.schema";
import { db } from "@/db/db";
import { blogSchema } from "@/db/schemas/blog.schema";
import { revalidatePath } from "next/cache";
import { desc, and, eq } from "drizzle-orm";

const uuidSchema = z.uuid("Invalid UUID");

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
    const [newBlog] = await db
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
    const message =
      error instanceof Error ? error.message : "Internal server error";
    console.error("createBlog failed:", error);
    return {
      success: false,
      message: "Internal server Error",
      error: message,
    };
  }
};

export const readBlog = async () => {
  try {
    const blogs = await db
      .select()
      .from(blogSchema)
      .orderBy(desc(blogSchema.createdAt));

    return {
      success: true,
      blogs,
    };
  } catch (error: unknown) {
    console.error("readBlog error:", error);
    return {
      success: false,
      error: "Failed to fetch blogs.",
      blogs: [],
    };
  }
};

export const updateBlog = async (
  blogId: string,
  updateData: z.infer<typeof createBlogSchema>,
) => {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return {
        success: false,
        error: "You must be logged in to update a blog.",
      };
    }
    const validUserId = uuidSchema.safeParse(blogId);
    if (!validUserId.success) {
      return { success: false, message: "Invalid user Id" };
    }
    const parsedData = createBlogSchema.safeParse(updateData);
    if (!parsedData.success) {
      return { success: false, error: "Invalid Fields" };
    }
    const [updatedBlog] = await db
      .update(blogSchema)
      .set({
        title: parsedData.data.title,
        description: parsedData.data.description,
        content: parsedData.data.content,
      })
      .where(
        and(
          eq(blogSchema.id, blogId),
          eq(blogSchema.authorId, session.user.id),
        ),
      )
      .returning();
    if (!updatedBlog) {
      return {
        success: false,
        error: "Blog not found or you are not authorized to update it.",
      };
    }
    revalidatePath("/");
    revalidatePath(`/blogs/${validUserId.data}`);
    return { success: true, message: "blog has been Updated", blog: updatedBlog };
  } catch (error: unknown) {
    console.error("update Blog error:", error);
    return {
      success: false,
      error: "Failed to update blog.",
      blogs: [],
    };
  }
};

export const deleteBlog = async (blogId: string) => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return {
      success: false,
      error: "You must be logged in to delete a blog.",
    };
  }
  const validBlogId = uuidSchema.safeParse(blogId);
  if (!validBlogId.success) {
    return { success: false, message: "Invalid blog Id" };
  }
  try {
    const [deletedBlog] = await db
      .delete(blogSchema)
      .where(
        and(
          eq(blogSchema.authorId, session.user.id),
          eq(blogSchema.id, validBlogId.data),
        ),
      )
      .returning();
    if (!deletedBlog) {
      return {
        success: false,
        error: "Blog not found or you are not authorized to delete it.",
      };
    }
    revalidatePath("/");
    revalidatePath(`/blogs/${validBlogId.data}`);
    return {
      success: true,
      message: "Blog has been deleted",
      blog: deletedBlog,
    };
  } catch (error) {
    console.error("Delete Blog error:", error);
    return {
      success: false,
      error: "Failed to Delete blog.",
      blogs: [],
    };
  }
};
