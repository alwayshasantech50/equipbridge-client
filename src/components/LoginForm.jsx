"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Boxes, Eye, EyeOff, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import GoogleLogin from "@/components/GoogleLogin";

const LoginForm = () => {
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();

    if (loading) {
      return;
    }

    const form = event.currentTarget;

    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;

    if (!email || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        toast.error(error.message || "Unable to log in.");
        return;
      }

      toast.success("Logged in successfully!");

      router.replace("/");
      router.refresh();
    } catch {
      toast.error("Unable to log in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex size-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <Boxes size={32} />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-widest text-amber-700">
            Welcome back to EquipBridge
          </p>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Your next idea
            <br />
            <span className="text-amber-700">starts here.</span>
          </h1>

          <p className="mt-6 max-w-md leading-8 text-stone-600">
            From everyday tasks to ambitious projects, find the equipment that
            helps you move forward. Log in and pick up where you left off.
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm text-stone-600">
            <span className="h-px w-10 bg-amber-500" />
            Less ownership. More possibilities.
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-9"
        >
          <h2 className="text-2xl font-bold">Log in to your account</h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Enter your details to continue.
          </p>

          <form onSubmit={handleLogin} className="mt-7">
            <fieldset disabled={loading} className="space-y-5">
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email address
                </label>

                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="input h-12 w-full rounded-xl border-stone-300 bg-white focus:border-amber-500 focus:outline-amber-500"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-2 block text-sm font-semibold"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className="input h-12 w-full rounded-xl border-stone-300 bg-white pr-12 focus:border-amber-500 focus:outline-amber-500"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 text-stone-500 hover:text-stone-900"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle
                      size={18}
                      aria-hidden="true"
                      className="animate-spin motion-reduce:animate-none"
                    />
                    Logging in...
                  </>
                ) : (
                  <>
                    Log in
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </>
                )}
              </button>
            </fieldset>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-stone-200" />
            <span className="text-xs text-stone-500">or continue with</span>
            <div className="h-px flex-1 bg-stone-200" />
          </div>

          <GoogleLogin />

          <p className="mt-6 text-center text-sm text-stone-600">
            New to EquipBridge?{" "}
            <Link
              href="/register"
              className="font-bold text-amber-800 underline-offset-4 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default LoginForm;
