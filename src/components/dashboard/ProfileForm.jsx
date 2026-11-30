"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LoaderCircle, Save, UserRound } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { useDashboard } from "@/components/dashboard/DashboardShell";

const ProfileForm = () => {
  const { user, setUser } = useDashboard();
  const reduceMotion = useReducedMotion();

  const [saving, setSaving] = useState(false);
  const [failedImage, setFailedImage] = useState("");

  const handleUpdateProfile = async (event) => {
    event.preventDefault();

    if (saving) {
      return;
    }

    const form = event.currentTarget;

    const name = form.elements.name.value.trim();
    const image = form.elements.image.value.trim();
    const phone = form.elements.phone.value.trim();
    const address = form.elements.address.value.trim();

    if (!name || name.length > 80) {
      toast.error("Name must contain between 1 and 80 characters.");
      return;
    }

    if (!image.startsWith("https://") && !image.startsWith("http://")) {
      toast.error("Photo URL must start with http:// or https://.");
      return;
    }

    if (phone.length > 30) {
      toast.error("Phone number cannot exceed 30 characters.");
      return;
    }

    if (address.length > 300) {
      toast.error("Address cannot exceed 300 characters.");
      return;
    }

    const updatedProfile = {
      name,
      image,
      phone,
      address,
    };

    setSaving(true);

    try {
      const { error } = await authClient.updateUser(updatedProfile);

      if (error) {
        toast.error(error.message || "Unable to update your profile.");
        return;
      }

      setUser({
        ...user,
        ...updatedProfile,
      });

      setFailedImage("");

      toast.success("Profile updated successfully!");
    } catch {
      toast.error("Unable to update your profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Account settings
      </p>

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Your profile
      </h1>

      <p className="mt-4 leading-7 text-stone-600">
        Keep your personal and contact information up to date.
      </p>

      <div className="mt-8 grid items-start gap-6 xl:grid-cols-3">
        <motion.aside
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 16,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl border border-stone-200 bg-white p-7 text-center"
        >
          <div className="mx-auto flex size-24 items-center justify-center overflow-hidden rounded-full bg-amber-100 text-amber-800 ring-4 ring-amber-50">
            {user.image && failedImage !== user.image ? (
              <Image
                src={user.image}
                alt={user.name}
                width={96}
                height={96}
                unoptimized
                referrerPolicy="no-referrer"
                onError={() => setFailedImage(user.image)}
                className="size-24 object-cover"
              />
            ) : (
              <UserRound size={42} />
            )}
          </div>

          <h2 className="mt-5 break-words text-xl font-bold">{user.name}</h2>

          <p className="mt-2 break-words text-sm text-stone-600">
            {user.email}
          </p>

          <span className="mt-4 inline-block rounded-full bg-amber-100 px-4 py-1.5 text-xs font-bold capitalize text-amber-900">
            {user.role}
          </span>

          <p className="mt-6 border-t border-stone-200 pt-5 text-xs leading-6 text-stone-500">
            Your saved profile photo appears here and in the account menu.
          </p>
        </motion.aside>

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 16,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 xl:col-span-2"
        >
          <h2 className="text-xl font-bold">Personal information</h2>

          <form onSubmit={handleUpdateProfile} className="mt-6">
            <fieldset disabled={saving} className="space-y-5">
              <div>
                <label
                  htmlFor="profile-name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Full name
                </label>

                <input
                  id="profile-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  defaultValue={user.name}
                  maxLength={80}
                  required
                  className="input h-12 w-full rounded-xl border-stone-300 bg-white focus:border-amber-500 focus:outline-amber-500"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email address
                </label>

                <input
                  id="profile-email"
                  type="email"
                  value={user.email}
                  readOnly
                  aria-describedby="profile-email-help"
                  className="input h-12 w-full rounded-xl border-stone-200 bg-stone-100 text-stone-500"
                />

                <p
                  id="profile-email-help"
                  className="mt-2 text-xs text-stone-500"
                >
                  Your login email cannot be changed here.
                </p>
              </div>

              <div>
                <label
                  htmlFor="profile-image"
                  className="mb-2 block text-sm font-semibold"
                >
                  Photo URL
                </label>

                <input
                  id="profile-image"
                  name="image"
                  type="url"
                  defaultValue={user.image}
                  placeholder="https://example.com/your-photo.jpg"
                  required
                  className="input h-12 w-full rounded-xl border-stone-300 bg-white focus:border-amber-500 focus:outline-amber-500"
                />

                <p className="mt-2 text-xs leading-5 text-stone-500">
                  Use a direct link to a publicly accessible image.
                </p>
              </div>

              <div>
                <label
                  htmlFor="profile-phone"
                  className="mb-2 block text-sm font-semibold"
                >
                  Phone number
                </label>

                <input
                  id="profile-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  defaultValue={user.phone}
                  placeholder="+880 1XXXXXXXXX"
                  maxLength={30}
                  className="input h-12 w-full rounded-xl border-stone-300 bg-white focus:border-amber-500 focus:outline-amber-500"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-address"
                  className="mb-2 block text-sm font-semibold"
                >
                  Address
                </label>

                <textarea
                  id="profile-address"
                  name="address"
                  autoComplete="street-address"
                  defaultValue={user.address}
                  placeholder="Enter your address"
                  rows={3}
                  maxLength={300}
                  className="textarea w-full rounded-xl border-stone-300 bg-white focus:border-amber-500 focus:outline-amber-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {saving ? (
                  <>
                    <LoaderCircle
                      size={18}
                      aria-hidden="true"
                      className="animate-spin motion-reduce:animate-none"
                    />
                    Saving changes...
                  </>
                ) : (
                  <>
                    <Save size={18} aria-hidden="true" />
                    Save changes
                  </>
                )}
              </button>
            </fieldset>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileForm;
