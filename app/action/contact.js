"use server";

import prisma from "@/lib/prisma";
import { contactMessageSchema } from "@/validation/contact";

export async function submitContactMessage(input) {
  const parsed = contactMessageSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Enter a name and a message between 5 and 2000 characters.",
    };
  }

  try {
    await prisma.contactMessage.create({
      data: parsed.data,
    });

    return { success: true, message: "Your message has been received." };
  } catch (error) {
    console.error("CONTACT MESSAGE ERROR:", error);
    return {
      success: false,
      message: "We could not send your message. Please try again.",
    };
  }
}
