import prisma from "./prisma";

export async function getAllTags() {
  return await prisma.tags.findMany();
}

export async function writeTag(name) {
  return await prisma.tags.create({
    data: {
      name,
    },
  });
}

export async function removeTag(id) {
  return await prisma.tags.delete({ where: { id:Number(id) } });
}
