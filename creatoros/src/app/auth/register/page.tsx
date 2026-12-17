import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { BrandMark } from "@/components/brand/brand-mark";
import { getT } from "@/lib/i18n/server";

export const metadata: Metadata = { title: "Create account", description: "Start building with CreatorOS" };

export default async function RegisterPage() {
  const t = await getT();
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-50/50 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <BrandMark className="h-12 w-12 rounded-xl" />
          <h1 className="mt-4 text-2xl font-bold text-navy-950">{t("auth.regCreate")}</h1>
          <p className="mt-1 text-sm text-navy-500">{t("home.trust2")}</p>
        </div>
        <div className="card p-8">
          <AuthForm mode="register" />
        </div>
        <p className="mt-6 text-center text-sm text-navy-500">
          Already have an account? <Link href="/auth/login" className="font-medium text-brand-600 hover:text-brand-700">{t("cta.signIn")}</Link>
        </p>
      </div>
    </div>
  );
}
