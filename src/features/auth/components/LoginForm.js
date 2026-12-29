"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";

import { loginSchema } from "../utils/authValidation";
import { loginAdmin, getCurrentAdmin } from "../services/authService";

export default function LoginForm() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (formData) => {
    setServerError("");
    setIsSubmitting(true);

    try {
      await loginAdmin(formData);

      try {
        await getCurrentAdmin();
      } catch {
        setServerError(
          "Login succeeded, but your session could not be verified. Please try again.",
        );
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch (error) {
      if (error.status === 401) {
        setServerError("Invalid email address or password.");
      } else if (error.status === 429) {
        setServerError(
          "Too many login attempts. Please try again after 15 minutes.",
        );
      } else if (error.status === 400) {
        setServerError(
          error.errors?.[0]?.message || "Please check your login details.",
        );
      } else {
        setServerError(
          error.message || "Something went wrong. Please try again.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-5">
      {/* Email */}
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-[#382820]"
        >
          Email address
        </label>

        <div className="relative">
          <Mail
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A897A]"
          />

          <input
            id="email"
            type="email"
            autoComplete="username"
            placeholder="Enter your email address"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
            className="w-full rounded-xl border border-[#D9C8AD] bg-white py-3.5 pl-11 pr-4 text-sm text-[#382820] outline-none transition placeholder:text-[#B3A597] focus:border-[#C66A35] focus:ring-2 focus:ring-[#C66A35]/10 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        {errors.email && (
          <p id="email-error" className="text-xs text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-[#382820]"
        >
          Password
        </label>

        <div className="relative">
          <LockKeyhole
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A897A]"
          />

          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
            className="w-full rounded-xl border border-[#D9C8AD] bg-white py-3.5 pl-11 pr-12 text-sm text-[#382820] outline-none transition placeholder:text-[#B3A597] focus:border-[#C66A35] focus:ring-2 focus:ring-[#C66A35]/10 disabled:cursor-not-allowed disabled:opacity-60"
          />

          <button
            type="button"
            onClick={() => setShowPassword((previous) => !previous)}
            disabled={isSubmitting}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A897A] transition hover:text-[#382820]"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {errors.password && (
          <p id="password-error" className="text-xs text-red-600">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Backend error */}
      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#C66A35] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#AD5729] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C66A35] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Signing in..." : "Sign in"}

        {!isSubmitting && (
          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        )}
      </button>
    </form>
  );
}
