import { db } from "@/lib/db";

import { cacheLife, cacheTag } from "next/cache";

import { getUserIdtag } from "./cache";

export const getUserById = async (id: string) => {
  "use cache";

  cacheLife("hours");
  cacheTag(getUserIdtag(id));
  
  try {
    const user = await db.user.findFirst({
      where: { id, status: "Active" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        address: true,
        picture: true,
        tel: true,
      },
    });
    return user;
  } catch (error) {
    console.error("Error getting user by id: ", error);
    return null;
  }
};