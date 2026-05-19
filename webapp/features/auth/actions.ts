"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import dbConnect from "@/services/db";
import User from "@/models/User";
import { revalidatePath } from "next/cache";

export async function syncUserWithDB() {
  const { userId, sessionClaims } = await auth();
  if (!userId) throw new Error("Not authenticated");

  await dbConnect();

  const existingUser = await User.findOne({ clerkId: userId });
  if (existingUser) return existingUser;

  const email = sessionClaims?.email as string || "";
  const firstName = sessionClaims?.firstName as string || "";
  const lastName = sessionClaims?.lastName as string || "";
  const imageUrl = sessionClaims?.imageUrl as string || "";

  const user = await User.create({
    clerkId: userId,
    email,
    firstName,
    lastName,
    imageUrl,
    role: "buyer",
    onboardingComplete: false,
  });

  return user;
}

export async function getUserByClerkId() {
  const { userId } = await auth();
  if (!userId) return null;

  await dbConnect();
  return User.findOne({ clerkId: userId });
}

export async function updateUserRole(role: "buyer" | "farmer" | "admin" | "transporter") {
  const { userId } = await auth();
  if (!userId) throw new Error("Not authenticated");

  const client = await clerkClient();
  await client.users.updateUserMetadata(userId, {
    publicMetadata: { role },
  });

  await dbConnect();
  await User.findOneAndUpdate({ clerkId: userId }, { role });

  revalidatePath("/");
}
