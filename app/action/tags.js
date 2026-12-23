"use server";

import { requireAdmin } from "@/lib/admin";
import { removeTag, writeTag } from "@/lib/tag";
import { positiveIdSchema } from "@/validation/id";
import { createTagSchema } from "@/validation/tag";
import { revalidatePath } from "next/cache";

export async function createTag(input) {
  const access = await requireAdmin();
  if (!access.ok) {
    return { success: false, message: access.message };
  }

  const validation = createTagSchema.safeParse(input);
  if (!validation.success) {
    return { success: false, message: "Enter a valid tag name." };
  }

  try {
    await writeTag(validation.data.name);
    revalidatePath("/");
    return { success: true, message: "Tag created successfully." };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to create tag." };
  }
}

export async function deleteTag(formData) {
  const access = await requireAdmin();
  if (!access.ok) {
    return { success: false, message: access.message };
  }

  const parsedId = positiveIdSchema.safeParse(formData?.get?.("id"));
  if (!parsedId.success) {
    return { success: false, message: "Select a valid tag to delete." };
  }

  try {
    const removed = await removeTag(parsedId.data);
    if (removed.count === 0) {
      return { success: false, message: "Tag not found." };
    }

    revalidatePath("/");
    return { success: true, message: "Tag deleted successfully." };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to delete tag." };
  }
}
