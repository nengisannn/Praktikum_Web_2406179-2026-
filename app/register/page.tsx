"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerAction } from "@/actions/auth";

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(registerAction, undefined);

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-md">
        <h1 className="mb-2 text-2xl font-bold text-slate-800">Registrasi Akun</h1>
        <p className="mb-6 text-sm text-slate-500">Daftarkan akun mahasiswa ke sistem.</p>

        {state?.error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-semibold text-slate-700">Nama Lengkap</label>
            <input id="name" name="name" type="text" required placeholder="Nama mahasiswa"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800" />
          </div>
          <div>
            <label htmlFor="nim" className="mb-1 block text-sm font-semibold text-slate-700">NIM (Opsional)</label>
            <input id="nim" name="nim" type="text" placeholder="Masukkan NIM mahasiswa"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold text-slate-700">Alamat Email</label>
            <input id="email" name="email" type="email" required placeholder="mahasiswa@itg.ac.id"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800" />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-semibold text-slate-700">Password (Min. 6 Karakter)</label>
            <input id="password" name="password" type="password" required minLength={6} placeholder="Minimal 6 karakter"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800" />
          </div>
          <button type="submit" disabled={isPending}
            className="w-full rounded-lg bg-emerald-600 py-2.5 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60">
            {isPending ? "Menyimpan..." : "Daftar Sekarang"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Sudah punya akun? <Link href="/login" className="font-semibold text-blue-600 hover:underline">Login di sini</Link>
        </p>
      </div>
    </main>
  );
}
