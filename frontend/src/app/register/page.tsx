
"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  Cloud,
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  UserPlus,
} from "lucide-react";

import "./register.css";

export default function RegisterPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [message, setMessage] = useState("");

  function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");

    if (!firstName.trim() || !lastName.trim()) {
      setMessage("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }

    if (!/^09\d{9}$/.test(phone)) {
      setMessage("شماره موبایل معتبر نیست.");
      return;
    }

    if (password.length < 8) {
      setMessage("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }

    setMessage("اطلاعات معتبر است. سیستم ثبت نام هنوز به سرور متصل نشده است.");
  }

  return (
    <main className="register-page">
      <div className="register-card">

        <a href="/" className="register-logo">
          <Cloud size={36} />
          <span>
            Daalops<span>.</span>
          </span>
        </a>

        <h1>ایجاد حساب کاربری</h1>

        <p className="register-description">
          به خانواده دالاپس بپیوندید
        </p>

        <form
          className="register-form"
          onSubmit={handleRegister}
        >

          {/* First Name and Last Name */}

          <div className="register-name-row">

            <div className="register-field">
              <label htmlFor="firstName">نام</label>

              <div className="register-input-group">
                <UserRound size={18} />

                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  placeholder="نام شما"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label htmlFor="lastName">نام خانوادگی</label>

              <div className="register-input-group">
                <UserRound size={18} />

                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  placeholder="نام خانوادگی"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>

          </div>

          {/* Phone Number */}

          <label htmlFor="phone">شماره موبایل</label>

          <div className="register-input-group">
            <Phone size={20} />

            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="09123456789"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={11}
              dir="ltr"
              required
            />
          </div>

          {/* Email */}

          <label htmlFor="email">آدرس ایمیل</label>

          <div className="register-input-group">
            <Mail size={20} />

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              dir="ltr"
              required
            />
          </div>

          {/* Password */}

          <label htmlFor="password">رمز عبور</label>

          <div className="register-input-group">
            <LockKeyhole size={20} />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="حداقل ۸ کاراکتر"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="register-eye-button"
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

          {/* Confirm Password */}

          <label htmlFor="confirmPassword">
            تکرار رمز عبور
          </label>

          <div className="register-input-group">
            <LockKeyhole size={20} />

            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="تکرار رمز عبور"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              required
            />

            <button
              type="button"
              className="register-eye-button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              aria-label={
                showConfirmPassword
                  ? "مخفی کردن تکرار رمز عبور"
                  : "نمایش تکرار رمز عبور"
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          </div>

          {/* Register Button */}

          <button
            type="submit"
            className="register-button"
          >
            ثبت نام در دالاپس
            <UserPlus size={20} />
          </button>

          {message && (
            <p className="register-message" role="status">
              {message}
            </p>
          )}

        </form>

        <div className="register-login-link">
          قبلاً ثبت نام کرده‌اید؟
          <a href="/login"> وارد شوید</a>
        </div>

        <a href="/" className="register-back-link">
          بازگشت به صفحه اصلی
        </a>

      </div>
    </main>
  );
}
