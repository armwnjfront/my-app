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
    const tag = await transaction.tags.findUnique({
      where: { id: Number(id) },
      select: { id: true },
    });

    if (!tag) {
      return { count: 0 };
    }

    await transaction.postTag.deleteMany({
      where: { tagId: Number(id) },
    });

    return transaction.tags.deleteMany({
      where: { id: Number(id) },
    });
  });
}
