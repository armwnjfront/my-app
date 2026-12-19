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
  return await prisma.$transaction(async (transaction) => {
    await transaction.postTag.deleteMany({
      where: { tagId: Number(id) },
    });

    return transaction.tags.delete({
      where: { id: Number(id) },
    });
  });
}
