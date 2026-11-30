"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Boxes, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import GoogleLogin from "@/components/GoogleLogin";

const RegisterForm = () => {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (event) => {
    event.preventDefault();

    if (loading) {
      return;
    }

    const form = event.currentTarget;

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const image = form.elements.image.value.trim();
    const password = form.elements.password.value;

    if (!name || !email || !image || !password) {
      toast.error("Please complete all fields.");
      return;
    }

    if (!image.startsWith("https://") && !image.startsWith("http://")) {
      toast.error("Photo URL must start with http:// or https://.");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must have at least 6 characters.");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain an uppercase letter.");
      return;
    }

    if (!/[a-z]/.test(password)) {
      toast.error("Password must contain a lowercase letter.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        image,
        password,
      });

      if (error) {
        toast.error(error.message || "Unable to create your account.");
        return;
      }

      toast.success("Account created successfully!");

      router.replace("/");
      router.refresh();
    } catch {
      toast.error("Unable to register. Please try again.");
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
            Welcome to EquipBridge
          </p>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            More possibilities.
            <br />
            <span className="text-amber-700">One account.</span>
          </h1>

          <p className="mt-6 max-w-md leading-8 text-stone-600">
            Find equipment for your next project, event, or everyday task.
            Create your account and discover what you can do with the right
            equipment.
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
          <h2 className="text-2xl font-bold">Create your account</h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Start exploring equipment for your next idea.
          </p>

          <form onSubmit={handleRegister} className="mt-7">
            <fieldset disabled={loading} className="space-y-5">
              <div>
                <label
                  htmlFor="register-name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Full name
                </label>

                <input
                  id="register-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your name"
                  required
                  className="input h-12 w-full rounded-xl border-stone-300 bg-white focus:border-amber-500 focus:outline-amber-500"
                />
              </div>

              <div>
                <label
                  htmlFor="register-email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email address
                </label>

                <input
                  id="register-email"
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
                  htmlFor="register-image"
                  className="mb-2 block text-sm font-semibold"
                >
                  Photo URL
                </label>

                <input
                  id="register-image"
                  name="image"
                  type="url"
                  placeholder="https://example.com/your-photo.jpg"
                  aria-describedby="photo-help"
                  required
                  className="input h-12 w-full rounded-xl border-stone-300 bg-white focus:border-amber-500 focus:outline-amber-500"
                />

                <p
                  id="photo-help"
                  className="mt-2 text-xs leading-5 text-stone-500"
                >
                  Use a direct link to a publicly accessible profile image.
                </p>
              </div>

              <div>
                <label
                  htmlFor="register-password"
                  className="mb-2 block text-sm font-semibold"
                >
                  Password
                </label>

                <input
                  id="register-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Create a password"
                  maxLength={128}
                  aria-describedby="password-help"
                  required
                  className="input h-12 w-full rounded-xl border-stone-300 bg-white focus:border-amber-500 focus:outline-amber-500"
                />

                <p
                  id="password-help"
                  className="mt-2 text-xs leading-5 text-stone-500"
                >
                  At least 6 characters, including an uppercase and a lowercase
                  letter.
                </p>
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
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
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
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-amber-800 underline-offset-4 hover:underline"
            >
              Log in
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default RegisterForm;
