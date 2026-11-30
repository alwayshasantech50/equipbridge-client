"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronDown, LoaderCircle, LogOut, UserRound } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const UserMenu = () => {
  const router = useRouter();

  const [loggingOut, setLoggingOut] = useState(false);

  const [failedImage, setFailedImage] = useState("");

  const { data: session, isPending, error, refetch } = authClient.useSession();

  const handleLogout = async () => {
    if (loggingOut) {
      return;
    }

    setLoggingOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error(error.message || "Unable to log out.");
        return;
      }

      toast.success("Logged out successfully!");

      router.replace("/");
      router.refresh();
    } catch {
      toast.error("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  if (isPending) {
    return (
      <div
        role="status"
        className="flex items-center gap-2 text-sm text-stone-200"
      >
        <LoaderCircle
          size={19}
          aria-hidden="true"
          className="animate-spin motion-reduce:animate-none"
        />

        <span className="sr-only sm:not-sr-only">Checking account...</span>
      </div>
    );
  }

  if (error) {
    return (
      <button
        type="button"
        onClick={() => refetch()}
        className="cursor-pointer rounded-xl border border-white/30 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10"
      >
        Retry account check
      </button>
    );
  }

  if (!session) {
    return (
      <div className="flex items-center gap-2 sm:gap-4">
        <Link
          href="/login"
          className="rounded-lg px-2 py-2 text-sm font-semibold text-white transition-colors hover:text-amber-300"
        >
          Login
        </Link>

        <Link
          href="/register"
          className="rounded-xl bg-amber-400 px-3 py-2.5 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300 sm:px-5"
        >
          Register
        </Link>
      </div>
    );
  }

  const user = session.user;

  return (
    <details className="dropdown dropdown-end">
      <summary
        aria-label={`Open account menu for ${user.name}`}
        className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-white/20 p-1.5 transition-colors hover:bg-white/10"
      >
        <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-amber-100 text-amber-800">
          {user.image && failedImage !== user.image ? (
            <Image
              src={user.image}
              alt={user.name}
              width={36}
              height={36}
              unoptimized
              referrerPolicy="no-referrer"
              onError={() => setFailedImage(user.image)}
              className="size-9 object-cover"
            />
          ) : (
            <UserRound size={21} />
          )}
        </span>

        <span className="hidden max-w-28 truncate text-sm font-semibold text-white xl:block">
          {user.name}
        </span>

        <ChevronDown
          size={16}
          aria-hidden="true"
          className="mr-1 text-stone-300"
        />
      </summary>

      <div className="dropdown-content z-50 mt-3 w-64 rounded-2xl border border-stone-200 bg-white p-5 text-stone-900 shadow-xl">
        <p className="break-words font-bold">{user.name}</p>

        <p className="mt-1 break-words text-sm text-stone-600">{user.email}</p>

        <span className="mt-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold capitalize text-amber-900">
          {user.role || "customer"}
        </span>

        <div className="mt-4 border-t border-stone-200 pt-3">
          <Link
            href="/dashboard"
            className="block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-stone-100"
          >
            Dashboard
          </Link>

          <Link
            href="/all-equipment"
            className="block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-stone-100"
          >
            Browse equipment
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut size={17} aria-hidden="true" />

            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
    </details>
  );
};

export default UserMenu;
