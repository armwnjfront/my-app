import prisma from "./prisma";

export async function getAllPosts() {
  return await prisma.posts.findMany({
    select: {
      id: true,
      body: true,
      title: true,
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

export async function getPostById(id) {
  return await prisma.posts.findUnique({
    where: { id:Number(id) },
    select: {
      id: true,
      title: true,
      body: true,
    },
  });
}

export async function writePost({ title, body, userId }) {
  return await prisma.posts.create({
    data: {
      title,
      body,
      user: {
        connect: {
          id: userId,
        },
      },
    },
    select: {
      id: true,
      title: true,
      body: true,
    },
  });
}

export async function refreshPost({ title, body, id }) {
  return await prisma.posts.update({
    where: { id },
    data: {
      title,
      body,
    },
    select: {
      id: true,
      title: true,
      body: true,
    },
  });
}

export async function removePost({ id }) {
  return await prisma.posts.delete({
    where: { id },
    select: {
      id: true,
      title: true,
      body: true,
    },
  });
}
