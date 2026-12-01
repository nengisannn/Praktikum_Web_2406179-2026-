import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { logoutAction } from "@/actions/auth";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");
  if (!sessionCookie) redirect("/login");

  let userData: { name: string; nim?: string | null; email: string; role: string };
  try {
    userData = JSON.parse(sessionCookie.value);
  } catch {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="mb-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">HALAMAN TERPROTEKSI</span>
            <h1 className="text-2xl font-bold text-slate-800">Selamat Datang, {userData.name}</h1>
          </div>
          <form action={logoutAction}>
            <button type="submit" className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Keluar (Logout)</button>
          </form>
        </div>
        <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          <h2 className="mb-3 text-base font-bold text-slate-800">Informasi Sesi Aktif</h2>
          <p><strong>Nama Lengkap:</strong> {userData.name}</p>
          <p><strong>NIM:</strong> {userData.nim || "Belum diisi"}</p>
          <p><strong>Email:</strong> {userData.email}</p>
          <p><strong>Hak Akses:</strong> {userData.role}</p>
        </div>
        <Link href="/dashboard/profile" className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700">
          Lihat Profil Saya
        </Link>
      </div>
    </main>
  );
}
