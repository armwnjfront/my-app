"use server";

import { requireAdmin } from "@/lib/admin";
import { refreshPost, removePost, writePost } from "@/lib/post";
import { positiveIdSchema } from "@/validation/id";
import { createPostSchema, updatePostSchema } from "@/validation/post";
import { revalidatePath } from "next/cache";

export async function createPost(input) {
  const access = await requireAdmin();
  if (!access.ok) {
    return { success: false, message: access.message };
  }

  const parsed = createPostSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Enter a title, a story, and select at least one tag.",
    };
  }

  try {
    await writePost({
      ...parsed.data,
      userId: access.user.id,
    });
    revalidatePath("/");
    return { success: true, message: "Post created!" };
  } catch (error) {
    console.error(error);
    return { success: false, message: "error to create post !!" };
  }
}

export async function deletePost(formData) {
  const access = await requireAdmin();
  if (!access.ok) {
    return { success: false, message: access.message };
  }

  const parsedId = positiveIdSchema.safeParse(formData?.get?.("id"));
  if (!parsedId.success) {
    return { success: false, message: "Select a valid post to delete." };
  }

  try {
    const removed = await removePost({
      id: parsedId.data,
      userId: access.user.id,
    });
    if (removed.count === 0) {
      return {
        success: false,
        message: "Post not found or you do not have permission to delete it.",
      };
    }

    revalidatePath("/");
    return { success: true, message: "Post deleted successfully." };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to delete post." };
  }
}

export async function updatePost(formData) {
  const access = await requireAdmin();
  if (!access.ok) {
    return { success: false, message: access.message };
  }

  const parsed = updatePostSchema.safeParse({
    id: formData?.get?.("id"),
    title: formData?.get?.("title"),
    body: formData?.get?.("body"),
  });
  if (!parsed.success) {
    return { success: false, message: "Invalid post data." };
  }

  try {
    const updated = await refreshPost({
      title: parsed.data.title,
      body: parsed.data.body,
      id: parsed.data.id,
      userId: access.user.id,
    });
    if (updated.count === 0) {
      return { success: false, message: "Post not found or forbidden." };
    }

    revalidatePath("/");
    return { success: true, message: "Post Updated👍" };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to Update post!" };
  }
}
