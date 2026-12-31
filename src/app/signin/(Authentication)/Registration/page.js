


"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import Link from "next/link";
import { useFormStatus } from "react-dom";
import "../auth.css";

export default function RegistrationPage() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
  const [message, setMessage] = useState("");
  const {pending}=useFormStatus();

  const password = watch("password");

  const onSubmit = (data) => {
    setMessage("");
    const email = data.email.trim().toLowerCase();
    try {
      const users = JSON.parse(localStorage.getItem("cwe-users") || "[]");
      if (users.some((user) => user.email === email)) {
        setMessage("An account with this email already exists. Please sign in.");
        return;
      }
      users.push({ name: data.name.trim(), email, password: data.password });
      localStorage.setItem("cwe-users", JSON.stringify(users));
      setMessage("Account created. You can now sign in.");
    } catch {
      setMessage("Could not save your account in this browser. Please try again.");
    }
  };

  return (
    <main className="auth-page registration-page mx-auto w-full max-w-md p-6">
      <h1 className="mb-6 text-2xl font-semibold">Create an account</h1>
      {message && <p role="status" className="mb-4 text-sm">{message}</p>}

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label htmlFor="name" className="mb-1 block">Full name</label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="w-full rounded border p-2"
            {...register("name", {
              required: "Full name is required",
              minLength: { value: 2, message: "Name must be at least 2 characters" },
            })}
          />
          {errors.name && <p id="name-error" role="alert" className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="w-full rounded border p-2"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          {errors.email && <p id="email-error" role="alert" className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="Create a password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            className="w-full rounded border p-2"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 8, message: "Password must be at least 8 characters" },
            })}
          />
          {errors.password && <p id="password-error" role="alert" className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="mb-1 block">Confirm password</label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined}
            className="w-full rounded border p-2"
            {...register("confirmPassword", {
              required: "Please confirm your password",
              validate: (value) => value === password || "Passwords do not match",
            })}
          />
          {errors.confirmPassword && <p id="confirm-password-error" role="alert" className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}

          className="w-full rounded bg-blue-600 p-2 font-medium text-white disabled:opacity-60"
        >
          {isSubmitting ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="mt-4 text-sm">Already have an account? <Link className="text-blue-600 underline" href="/signin/Signinpage">Sign in</Link></p>
    </main>
  );
}
