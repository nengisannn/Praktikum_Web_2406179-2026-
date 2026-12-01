import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

type SessionData = {
  id: number;
  name: string;
  nim?: string | null;
  email: string;
  role: string;
};

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");

  if (!sessionCookie) redirect("/login");

  let userData: SessionData;
  try {
    userData = JSON.parse(sessionCookie.value) as SessionData;
  } catch {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="mb-3 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
          PROFIL PENGGUNA TERPROTEKSI
        </span>
        <h1 className="text-2xl font-bold text-slate-800">Profil Mahasiswa</h1>
        <p className="mb-6 mt-2 text-sm text-slate-500">Informasi akun dari session login yang sedang aktif.</p>

        <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-5">
          <div>
            <p className="text-sm text-slate-500">Nama Lengkap</p>
            <p className="font-semibold text-slate-800">{userData.name}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">NIM</p>
            <p className="font-semibold text-slate-800">{userData.nim || "Belum diisi"}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Email</p>
            <p className="font-semibold text-slate-800">{userData.email}</p>
          </div>
          <div>
            <p className="text-sm text-slate-500">Hak Akses</p>
            <p className="font-semibold text-slate-800">{userData.role}</p>
          </div>
        </div>

        <Link href="/dashboard" className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700">
          Kembali ke Dashboard
        </Link>
      </div>
    </main>
  );
}
