"use server";


import { removeTag, writeTag } from "@/lib/tag";

export async function createTag({ name }) {
  try {
    await writeTag(name);

    return { success: true, message: "tag created ! " };
  } catch (error) {
    return { success: false, message: "failed to create tag ! " };
  }
}

export async function deleteTag(formData) {
  try {
    const id = formData.get("id")
    await removeTag(id)

    return { success: true, message: "tag deleted ! " };
  } catch (error) {
    return { success: false, message: "failed to delete tag ! " };
  }
}