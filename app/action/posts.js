"use server";

import { refreshPost, removePost, writePost } from "@/lib/post";
import prisma from "@/lib/prisma";
import { updateTag } from "next/cache";

export async function createPost({ title, body, tags }) {
  try {
    await writePost({ title, body, userId: 1 });
    updateTag("posts-list");
    return { success: true, message: "Post created!" };
  } catch (error) {
    return { success: false, message: "error to create post !!" };
  }
}

export async function deletePost(formData) {
  try {
    await removePost(id);
    updateTag("posts-list");
    return { success: true, message: "Post deleted!" };
  } catch (error) {
    console.error(error);
    return { success: false, message: "error to Post deleted!" };
  }
}

export async function updatePost(formData) {
  try {
    const id = formData.get("id");
    const title = formData.get("title");
    const body = formData.get("body");

    await refreshPost({title , body , id});

    return { success: true, message: "Post Updated👍" };
  } catch (error) {
    console.log(error);
    updateTag("posts-list");
    return { success: false, message: "Failed to Update post!" };
  }
}
