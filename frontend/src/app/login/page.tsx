
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  Cloud,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";

import "./login.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("سیستم ورود هنوز به سرور متصل نشده است.");
  }

  return (
    <main className="login-page">
      <div className="login-card">

        <Link href="/" className="login-logo">
          <Cloud size={36} />
          <span>
            Daalops<span>.</span>
          </span>
        </Link>

        <h1>خوش آمدید</h1>

        <p className="login-description">
          وارد حساب کاربری دالاپس خود شوید
        </p>

        <form
          onSubmit={handleLogin}
          className="login-form"
        >
          <label htmlFor="email">
            آدرس ایمیل
          </label>

          <div className="login-input-group">
            <Mail size={20} />

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              dir="ltr"
            />
          </div>

          <label htmlFor="password">
            رمز عبور
          </label>

          <div className="login-input-group">
            <LockKeyhole size={20} />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="رمز عبور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="login-eye-button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={
                showPassword
                  ? "مخفی کردن رمز عبور"
                  : "نمایش رمز عبور"
              }
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          </div>

          <button
            type="submit"
            className="login-button"
          >
            ورود به حساب کاربری
            <ArrowLeft size={20} />
          </button>

          {message && (
            <p className="login-message" role="status">
              {message}
            </p>
          )}
        </form>
        <div className="login-register-link">
          حساب کاربری ندارید؟
          <a href="/register"> ثبت نام کنید</a>
        </div>

        <Link href="/" className="login-back-link">
          بازگشت به صفحه اصلی
        </Link>

      </div>
    </main>
  );
}
