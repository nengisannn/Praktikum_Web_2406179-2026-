"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

type ActionState = { error?: string } | undefined;

export async function registerAction(
  _prevState: ActionState,
  formData: FormData
) {
  const name = String(formData.get("name") ?? "").trim();
  const nim = String(formData.get("nim") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name || !email || !password) {
    return { error: "Nama, email, dan password wajib diisi!" };
  }

  if (password.length < 6) {
    return { error: "Password minimal 6 karakter!" };
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return { error: "Email sudah terdaftar! Silakan gunakan email lain." };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      name,
      nim: nim || null,
      email,
      password: hashedPassword,
    },
  });

  redirect("/login");
}

export async function loginAction(
  _prevState: ActionState,
  formData: FormData
) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan password wajib diisi!" };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { error: "Email tidak ditemukan dalam sistem!" };
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return { error: "Password yang Anda masukkan salah!" };
  }

  const sessionPayload = JSON.stringify({
    id: user.id,
    name: user.name,
    nim: user.nim,
    email: user.email,
    role: user.role,
    loginAt: new Date().toISOString(),
  });

  const cookieStore = await cookies();
  cookieStore.set("praktikum_session", sessionPayload, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });

  redirect("/dashboard");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("praktikum_session");
  redirect("/login");
}
