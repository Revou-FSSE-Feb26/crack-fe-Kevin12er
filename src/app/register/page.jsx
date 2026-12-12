"use client";

import Navbar from "@/app/components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/authcontext";
import { fetchApi } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  // Menggunakan 'loading' (sesuai penamaan di AuthContext)
  const { user, login: loginUser, isAuthenticated, loading } = useAuth();
  const [errorMessage, setErrorMessage] = useState("");

  // 1. Redirect Otomatis jika user sudah terautentikasi
  useEffect(() => {
    if (loading) return;

    if (isAuthenticated && user) {
      const userRole = String(user.role || "").toUpperCase();
      const isGuru = userRole === "INSTRUCTOR" || userRole === "GURU";

      router.replace(isGuru ? "/dashboard/guru" : "/dashboard/siswa");
    }
  }, [isAuthenticated, user, loading, router]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      nama: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data) => {
    setErrorMessage("");
    try {
      // 1. Register Akun (Backend menetapkan role STUDENT demi keamanan)
      await fetchApi("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: data.nama,
          email: data.email,
          password: data.password,
        }),
      });

      // 2. Auto-Login setelah pendaftaran sukses
      const loginRes = await fetchApi("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      const jwtToken = loginRes?.access_token || loginRes?.token;

      if (jwtToken) {
        localStorage.setItem("token", jwtToken);
      }

      // 3. Auto-Enrollment ke Semua Kelas untuk Siswa Baru
      if (jwtToken) {
        try {
          const courses = await fetchApi("/courses").catch(() => []);
          const courseList = Array.isArray(courses) ? courses : courses?.data || [];

          await Promise.all(
            courseList.map((c) =>
              fetchApi("/enrollments", {
                method: "POST",
                body: JSON.stringify({ courseId: c.id }),
              }).catch(() => null)
            )
          );
        } catch (enrollErr) {
          console.warn("Auto-enroll error:", enrollErr);
        }
      }

      const userData = loginRes?.user || {
        name: data.nama,
        email: data.email,
        role: "STUDENT",
      };

      loginUser(userData);
      router.push("/dashboard/siswa");
    } catch (err) {
      setErrorMessage(
        err.message || "Gagal mendaftar. Email mungkin sudah digunakan."
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="relative min-h-[calc(100vh-80px)] flex items-center justify-center p-4 py-12 bg-base text-primary font-jakarta overflow-hidden">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 h-[450px] w-[450px] rounded-full bg-brand/10 blur-[120px] opacity-60" />

        <div className="relative z-10 w-full max-w-md rounded-[2rem] bg-surface/80 p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-line backdrop-blur-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-brand">
              Learn<span className="text-primary font-medium">Bridge</span>
            </h1>
            <p className="text-xs font-bold uppercase tracking-widest text-muted mt-2">
              Daftar Akun Siswa Baru
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-av-red/10 border border-av-red/30 text-av-red text-xs font-semibold text-center">
                {errorMessage}
              </div>
            )}

            <div>
              <label
                htmlFor="nama-lengkap"
                className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2"
              >
                Nama Lengkap
              </label>
              <input
                id="nama-lengkap"
                type="text"
                placeholder="Masukkan nama lengkap"
                {...register("nama", {
                  required: "Nama lengkap wajib diisi",
                  minLength: {
                    value: 2,
                    message: "Nama minimal 2 karakter",
                  },
                })}
                className={`w-full rounded-2xl border bg-base/80 px-4 py-3.5 text-sm text-primary placeholder:text-muted/40 focus:outline-none transition-all ${
                  errors.nama
                    ? "border-av-red focus:border-av-red focus:ring-1 focus:ring-av-red"
                    : "border-line focus:border-brand focus:ring-1 focus:ring-brand focus:bg-base"
                }`}
              />
              {errors.nama && (
                <p className="text-xs text-av-red mt-1">
                  {errors.nama.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="daftar-email"
                className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2"
              >
                Email
              </label>
              <input
                type="email"
                placeholder="nama@gmail.com"
                id="daftar-email"
                {...register("email", {
                  required: "Email wajib diisi",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Format email tidak valid",
                  },
                })}
                className={`w-full rounded-2xl border bg-base/80 px-4 py-3.5 text-sm text-primary placeholder:text-muted/40 focus:outline-none transition-all ${
                  errors.email
                    ? "border-av-red focus:border-av-red focus:ring-1 focus:ring-av-red"
                    : "border-line focus:border-brand focus:ring-1 focus:ring-brand focus:bg-base"
                }`}
              />
              {errors.email && (
                <p className="text-xs text-av-red mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password-input"
                className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2"
              >
                Password
              </label>
              <input
                type="password"
                placeholder="masukkan password kamu"
                id="password-input"
                {...register("password", {
                  required: "Password wajib diisi",
                  minLength: {
                    value: 6,
                    message: "Password minimal 6 karakter",
                  },
                })}
                className={`w-full rounded-2xl border bg-base/80 px-4 py-3.5 text-sm text-primary placeholder:text-muted/40 focus:outline-none transition-all ${
                  errors.password
                    ? "border-av-red focus:border-av-red focus:ring-1 focus:ring-av-red"
                    : "border-line focus:border-brand focus:ring-1 focus:ring-brand focus:bg-base"
                }`}
              />
              {errors.password && (
                <p className="text-xs text-av-red mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password-repeat"
                className="block text-xs font-bold text-secondary uppercase tracking-wider mb-2"
              >
                Konfirmasi Password
              </label>
              <input
                type="password"
                placeholder="ketik ulang password kamu"
                id="password-repeat"
                {...register("confirmPassword", {
                  required: "Konfirmasi password wajib diisi",
                  validate: (value) =>
                    value === password || "Password tidak cocok",
                })}
                className={`w-full rounded-2xl border bg-base/80 px-4 py-3.5 text-sm text-primary placeholder:text-muted/40 focus:outline-none transition-all ${
                  errors.confirmPassword
                    ? "border-av-red focus:border-av-red focus:ring-1 focus:ring-av-red"
                    : "border-line focus:border-brand focus:ring-1 focus:ring-brand focus:bg-base"
                }`}
              />
              {errors.confirmPassword && (
                <p className="text-xs text-av-red mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full cursor-pointer rounded-2xl bg-brand py-4 text-sm font-bold text-primary shadow-lg shadow-brand/20 transition-all hover:bg-brand-hover active:scale-[0.98] disabled:opacity-50"
            >
              {isSubmitting ? "Mendaftarkan..." : "Daftar Akun Siswa"}
            </button>
          </form>

          <p className="text-xs font-semibold text-secondary text-center mt-5">
            Sudah punya akun?{" "}
            <a
              href="/login"
              className="text-brand hover:underline cursor-pointer font-bold inline-block active:scale-95 transition-all"
            >
              Masuk di sini
            </a>
          </p>

          <div className="mt-8 pt-6 border-t border-line text-center">
            <p className="text-xs text-muted">
              Hak Cipta © 2026 LearnBridge Team. All rights reserved.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}