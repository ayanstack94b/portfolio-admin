import LoginForm from "@/features/auth/components/LoginForm";
import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Admin Login",
  description: "Sign in to your portfolio administration workspace.",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4EFE5] px-5 py-12">
      <div className="w-full max-w-[440px]">
        {/* Brand */}
        <div className="mb-9 text-center">
          <div className="mb-5 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C66A35] text-white">
              <ShieldCheck size={25} strokeWidth={1.8} />
            </div>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C66A35]">
            Ayan Banerjee
          </p>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#382820]">
            Admin Workspace
          </h1>

          <p className="mt-2 text-sm text-[#8C7B6B]">
            Sign in to manage your digital portfolio.
          </p>
        </div>

        {/* Login Card */}
        <section className="rounded-2xl border border-[#E5D9C8] bg-white p-7 shadow-[0_12px_40px_rgba(56,40,32,0.06)] sm:p-9">
          <div className="mb-7">
            <h2 className="text-lg font-semibold text-[#382820]">
              Welcome back
            </h2>

            <p className="mt-1.5 text-sm text-[#8C7B6B]">
              Enter your credentials to continue.
            </p>
          </div>

          <LoginForm />

          <div className="mt-7 border-t border-[#EEE4D5] pt-5">
            <div className="flex items-center justify-center gap-2 text-xs text-[#9A897A]">
              <ShieldCheck size={14} />
              <span>Secure administrator access</span>
            </div>
          </div>
        </section>

        {/* Footer */}
        <p className="mt-7 text-center text-xs text-[#A39485]">
          © {new Date().getFullYear()} Ayan Banerjee. All rights reserved.
        </p>
      </div>
    </main>
  );
}
