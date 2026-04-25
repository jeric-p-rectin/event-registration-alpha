"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../auth.module.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string } = {};
    if (!email) {
      newErrors.email = "Enter Student E-mail";
    }
    if (!password) {
      newErrors.password = "Enter Password";
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Mock login success
      console.log("Login submitted", { email, password });
    }
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.authCard}>
        <div className={styles.logoContainer}>
          <Image
            src="/alphalogo.png"
            alt="Wolf Logo"
            width={80}
            height={80}
            className={styles.logo}
          />
        </div>

        <div className={styles.headerText}>
          <h1 className={styles.title}>Student Login</h1>
          <p className={styles.subtitle}>Welcome back! Please login to your account</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <div
              className={`${styles.inputWrapper} ${
                errors.email ? styles.inputWrapperError : ""
              }`}
            >
              <Image
                src="/email.png"
                alt="Email"
                width={20}
                height={20}
                className={styles.inputIcon}
              />
              <input
                type="email"
                placeholder="example.123456@ortigas-cainta.sti.edu.ph"
                className={styles.input}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
              />
            </div>
            {errors.email && <p className={styles.errorText}>{errors.email}</p>}
          </div>

          <div className={styles.inputGroup}>
            <div
              className={`${styles.inputWrapper} ${
                errors.password ? styles.inputWrapperError : ""
              }`}
            >
              <Image
                src="/passkey.png"
                alt="Password"
                width={20}
                height={20}
                className={styles.inputIcon}
              />
              <input
                type="password"
                placeholder="Enter Passkey"
                className={styles.input}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password)
                    setErrors({ ...errors, password: undefined });
                }}
              />
            </div>
            {errors.password && (
              <p className={styles.errorText}>{errors.password}</p>
            )}
          </div>

          <button type="submit" className={styles.submitButton}>
            Login
          </button>
        </form>

        <p className={styles.footerText}>
          Don&apos;t have an Account? <Link href="/register" className={styles.link}>Register</Link>
        </p>
      </div>
    </div>
  );
}
