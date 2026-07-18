import { cookies } from "next/headers";
import type { UserType } from "@/app/_type/user";

// Set session cookie
export const setSession = async (user: UserType) => {
  const cookieStore = await cookies();

  cookieStore.set("session", JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // 1 day
    path: "/",
  });
};

// Get session cookie
export const getSession = async (): Promise<UserType | null> => {
  const cookieStore = await cookies();

  const session = cookieStore.get("session")?.value;

  if (!session) return null;

  const user: UserType = JSON.parse(session);

  return user;
};

// Delete session cookie
export const deleteSession = async () => {
  const cookieStore = await cookies();

  cookieStore.delete("session");
};