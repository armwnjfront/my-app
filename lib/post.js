import prisma from "./prisma";

export function normalizePostSearch(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().replace(/\s+/g, " ").slice(0, 80);
}

export async function getAllPosts({ limit, search = "" } = {}) {
  const query = normalizePostSearch(search);
  const safeLimit = Number.isSafeInteger(limit) && limit > 0 ? limit : undefined;

  return prisma.posts.findMany({
    where: query
      ? {
          OR: [
            { title: { contains: query } },
            { body: { contains: query } },
            { tags: { some: { tag: { name: { contains: query } } } } },
          ],
        }
      : undefined,
    // Posts do not have a createdAt column yet, so the auto-increment ID
    // is the most reliable way to show the newest stories first.
    orderBy: { id: "desc" },
    ...(safeLimit ? { take: safeLimit } : {}),
    select: {
      id: true,
      body: true,
      title: true,
      userId: true,
      user: {
        select: {
          id: true,
          profile: {
            select: {
              firstName: true,
              lastName: true,
            },
          },
        },
      },
      tags: {
        select: {
          tag: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  });
}

export async function getPostsByUserId(userId) {
  return prisma.posts.findMany({
    where: { userId },
    select: {
      id: true,
      title: true,
      body: true,
    },
  });
}

export async function getPostById(id) {
  const postId = Number(id);
  if (!Number.isSafeInteger(postId) || postId <= 0) {
    return null;
  }

  return prisma.posts.findUnique({
    where: { id: postId },
    select: {
      id: true,
      title: true,
      body: true,
    },
  });
}

export async function writePost({ title, body, userId, tags = [] }) {
  return await prisma.posts.create({
    data: {
      title,
      body,
      user: {
        connect: {
          id: userId,
        },
      },
      tags: {
        create: tags.map((tagId) => ({
          tag: {
            connect: {
              id: tagId,
            },
          },
        })),
      },
    },
    select: {
      id: true,
      title: true,
      body: true,
    },
  });
}

export async function refreshPost({ title, body, id, userId }) {
  return await prisma.posts.updateMany({
    where: { id, userId },
    data: {
      title,
      body,
    },
  });
}

export async function removePost({ id, userId }) {
  return await prisma.$transaction(async (transaction) => {
    const post = await transaction.posts.findFirst({
      where: { id, userId },
      select: { id: true },
    });

    if (!post) {
      return { count: 0 };
    }

    await transaction.postTag.deleteMany({
      where: { postId: id },
    });

    return transaction.posts.deleteMany({
      where: { id, userId },
    });
  });
}
