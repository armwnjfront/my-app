import prisma from "./prisma";

export async function getCommunityStats() {
  const [posts, members, topics] = await Promise.all([
    prisma.posts.count(),
    prisma.user.count(),
    prisma.tags.count(),
  ]);

  return { posts, members, topics };
}
