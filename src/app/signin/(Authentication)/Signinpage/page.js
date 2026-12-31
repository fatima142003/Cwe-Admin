"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import "../auth.css";

export default function SigninPage() {
  const [message, setMessage] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = ({ email, password }) => {
    setMessage("");
    try {
      const users = JSON.parse(localStorage.getItem("cwe-users") || "[]");
      const normalizedEmail = email.trim().toLowerCase();
      const user = users.find((item) => item.email === normalizedEmail && item.password === password);
      if (!user) {
        setMessage("Email or password is incorrect.");
        return;
      }
      localStorage.setItem("cwe-current-user", JSON.stringify({ name: user.name, email: user.email }));
      setMessage(`Welcome back, ${user.name}!`);
    } catch {
      setMessage("Could not read account data from this browser. Please try again.");
    }
  };

  return (
    <main className="auth-page signin-page">
      <h1>Sign in</h1>
      {message && <p role="status">{message}</p>}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" placeholder="Enter your email"
            aria-invalid={Boolean(errors.email)}
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
            })}
          />
          {errors.email && <p role="alert">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete="current-password" placeholder="Enter your password"
            aria-invalid={Boolean(errors.password)}
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && <p role="alert">{errors.password.message}</p>}
        </div>
        <button type="submit">Sign in</button>
      </form>
      <p>Need an account? <Link href="/signin/Registration">Register</Link></p>
    </main>
  );
}
