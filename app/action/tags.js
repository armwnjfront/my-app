"use server";

import { getAuthenticatedUser } from "@/lib/session";
import { removeTag, writeTag } from "@/lib/tag";
import { createTagSchema } from "@/validation/tag";

export async function createTag(input) {
  const validation = createTagSchema.safeParse(input);
  if (!validation.success) {
    return { success: false, message: "Enter a valid tag name." };
  }

  const user = await getAuthenticatedUser();
  if (!user) {
    return { success: false, message: "You must be signed in to create tags." };
  }

  try {
    await writeTag(validation.data.name);
    return { success: true, message: "Tag created successfully." };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to create tag." };
  }
}

export async function deleteTag(formData) {
  const rawId = formData?.get?.("id");
  const id = typeof rawId === "string" ? Number(rawId) : NaN;
  if (!Number.isSafeInteger(id) || id <= 0) {
    return { success: false, message: "Select a valid tag to delete." };
  }

  const user = await getAuthenticatedUser();
  if (!user) {
    return { success: false, message: "You must be signed in to delete tags." };
  }

  try {
    await removeTag(id)
    return { success: true, message: "Tag deleted successfully." };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to delete tag." };
  }
}