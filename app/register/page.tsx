"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "../auth.module.css";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [discord, setDiscord] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [errors, setErrors] = useState<{
    email?: string;
    discord?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};
    
    if (!email) {
      newErrors.email = "Enter Student E-mail";
    }
    if (!discord) {
      newErrors.discord = "Enter Discord Username";
    }
    if (!password) {
      newErrors.password = "Enter Password";
    }
    if (!confirmPassword) {
      newErrors.confirmPassword = "Enter Confirm Password";
    } else if (password && confirmPassword && password !== confirmPassword) {
      newErrors.confirmPassword = "Password dont match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Mock register success
      console.log("Register submitted", { email, discord, password });
    }
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.authCard}>
        <div className={styles.logoContainer}>
          <Image
            src="/avatar.png"
            alt="User Avatar"
            width={80}
            height={80}
            className={styles.logo}
          />
        </div>
        
        <div className={styles.headerText}>
          <h1 className={styles.title}>Welcome User!</h1>
          <p className={styles.subtitle}>Kindly fill up the form, to register!</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Student E-mail</label>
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
            <label className={styles.label}>Student Discord Username</label>
            <div
              className={`${styles.inputWrapper} ${
                errors.discord ? styles.inputWrapperError : ""
              }`}
            >
              <Image
                src="/discord.png"
                alt="Discord"
                width={20}
                height={20}
                className={styles.inputIcon}
              />
              <input
                type="text"
                placeholder="KatKat #123"
                className={styles.input}
                value={discord}
                onChange={(e) => {
                  setDiscord(e.target.value);
                  if (errors.discord) setErrors({ ...errors, discord: undefined });
                }}
              />
            </div>
            {errors.discord && <p className={styles.errorText}>{errors.discord}</p>}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Password</label>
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

          <div className={styles.inputGroup}>
            <label className={styles.label}>Confirm Password</label>
            <div
              className={`${styles.inputWrapper} ${
                errors.confirmPassword ? styles.inputWrapperError : ""
              }`}
            >
              <Image
                src="/passkey.png"
                alt="Confirm Password"
                width={20}
                height={20}
                className={styles.inputIcon}
              />
              <input
                type="password"
                placeholder="Enter Passkey"
                className={styles.input}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword)
                    setErrors({ ...errors, confirmPassword: undefined });
                }}
              />
            </div>
            {errors.confirmPassword && (
              <p className={styles.errorText}>{errors.confirmPassword}</p>
            )}
          </div>

          <button type="submit" className={styles.submitButton}>
            Register
          </button>
        </form>

        <p className={styles.footerText}>
          Already have an Account? <Link href="/login" className={styles.link}>Login</Link>
        </p>
      </div>
    </div>
  );
}
