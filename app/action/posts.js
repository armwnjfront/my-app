"use server";

import { refreshPost, removePost, writePost } from "@/lib/post";
import { getAuthenticatedUser } from "@/lib/session";
import { revalidatePath } from "next/cache";
import { createPostSchima } from "@/validation/post";

export async function createPost(input) {
  const parsed = createPostSchima.safeParse(input);
  if (!parsed.success) {
    return { success: false, message: "Invalid post data." };
  }

  const user = await getAuthenticatedUser();
  if (!user) {
    return { success: false, message: "Unauthorized." };
  }

  try {
    await writePost({
      ...parsed.data,
      userId: user.id,
    });
    revalidatePath("/");
    return { success: true, message: "Post created!" };
  } catch (error) {
    console.error(error);
    return { success: false, message: "error to create post !!" };
  }
}

export async function deletePost(formData) {
  const rawId = formData?.get?.("id");
  const id = typeof rawId === "string" ? Number(rawId) : NaN;
  if (!Number.isSafeInteger(id) || id <= 0) {
    return { success: false, message: "Select a valid post to delete." };
  }

  const user = await getAuthenticatedUser();
  if (!user) {
    return { success: false, message: "You must be signed in to delete posts." };
  }

  try {
    const removed = await removePost({ id, userId: user.id });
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
  const rawId = formData?.get?.("id");
  const id = typeof rawId === "string" ? Number(rawId) : NaN;
  const title = formData?.get?.("title");
  const body = formData?.get?.("body");

  if (
    !Number.isSafeInteger(id) ||
    id <= 0 ||
    typeof title !== "string" ||
    typeof body !== "string" ||
    title.length === 0 ||
    title.length > 125 ||
    body.length === 0 ||
    body.length > 200
  ) {
    return { success: false, message: "Invalid post data." };
  }

  const user = await getAuthenticatedUser();
  if (!user) {
    return { success: false, message: "Unauthorized." };
  }

  try {
    const updated = await refreshPost({
      title,
      body,
      id,
      userId: user.id,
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
