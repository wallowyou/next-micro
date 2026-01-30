"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
type FormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  agree: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>> & {
  general?: string;
};

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined, general: undefined }));
  };

  const validate = (data: FormData): FormErrors => {
    const newErrors: FormErrors = {};

    if (!data.name.trim()) {
      newErrors.name = "请输入用户名";
    }

    if (!data.email.trim()) {
      newErrors.email = "请输入邮箱";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = "邮箱格式不正确";
    }

    if (!data.password) {
      newErrors.password = "请输入密码";
    } else if (data.password.length < 6) {
      newErrors.password = "密码长度至少 6 位";
    }

    if (!data.confirmPassword) {
      newErrors.confirmPassword = "请再次输入密码";
    } else if (data.confirmPassword !== data.password) {
      newErrors.confirmPassword = "两次输入的密码不一致";
    }

    if (!data.agree) {
      newErrors.agree = "请先阅读并同意服务条款";
    }

    return newErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage("");

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      // 这里可以替换为真实的注册接口调用
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSuccessMessage("注册成功！你现在可以使用该账号登录了");
      document.cookie = "appInstalled=1; path=/; max-age=31536000";
      router.replace("/apps");
      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        agree: false,
      });
    } catch (error) {
      setErrors({
        general: "注册失败，请稍后重试",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#111_0,#000_40%,#111_100%)] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-black/60 p-8 shadow-[0_18px_60px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-2xl">
            📦
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            创建新账号
          </h1>
          <p className="mt-2 text-sm text-white/60">
            注册一个简单的演示账号，体验应用功能
          </p>
        </div>

        {errors.general && (
          <div className="mb-4 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {errors.general}
          </div>
        )}

        {successMessage && (
          <div className="mb-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-medium text-white/80"
            >
              用户名
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              className="block w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400 focus:bg-black/40 focus:ring-2 focus:ring-emerald-500/40"
              placeholder="例如：Alice"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-300">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-white/80"
            >
              邮箱
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className="block w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400 focus:bg-black/40 focus:ring-2 focus:ring-emerald-500/40"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-300">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-white/80"
            >
              密码
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              className="block w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400 focus:bg-black/40 focus:ring-2 focus:ring-emerald-500/40"
              placeholder="至少 6 位字符"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-300">{errors.password}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1.5 block text-sm font-medium text-white/80"
            >
              确认密码
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="block w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400 focus:bg-black/40 focus:ring-2 focus:ring-emerald-500/40"
              placeholder="再次输入密码"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-300">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <div className="flex items-start gap-2">
            <input
              id="agree"
              name="agree"
              type="checkbox"
              checked={form.agree}
              onChange={handleChange}
              className="mt-1 h-4 w-4 rounded border-white/30 bg-black/40 text-emerald-500 focus:ring-emerald-500/60"
            />
            <label
              htmlFor="agree"
              className="text-xs leading-5 text-white/70"
            >
              我已阅读并同意
              <button
                type="button"
                className="ml-1 inline-flex items-center text-emerald-300 underline-offset-4 hover:underline"
              >
                服务条款
              </button>
            </label>
          </div>
          {errors.agree && (
            <p className="mt-1 text-xs text-red-300">{errors.agree}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center rounded-2xl bg-emerald-500 px-4 py-2.5 text-sm font-medium text-black shadow-[0_10px_30px_rgba(16,185,129,0.35)] transition hover:bg-emerald-400 hover:shadow-[0_16px_45px_rgba(16,185,129,0.45)] disabled:cursor-not-allowed disabled:bg-emerald-600/70 disabled:shadow-none"
          >
            {submitting ? "正在注册..." : "注册"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-white/50">
          已有账号？
          <Link
            href="/"
            className="ml-1 text-emerald-300 underline-offset-4 hover:underline"
          >
            返回首页
          </Link>
        </p>
      </div>
    </div>
  );
}
