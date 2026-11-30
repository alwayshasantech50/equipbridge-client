"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { ArrowLeft, LoaderCircle, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import UserMenu from "@/components/UserMenu";
import { authClient } from "@/lib/auth-client";
import { getAuthHeaders } from "@/lib/getAuthHeaders";
import { dashboardNavigation } from "@/lib/dashboard-navigation";

const DashboardContext = createContext(null);

export const useDashboard = () => {
  return useContext(DashboardContext);
};

const DashboardShell = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [account, setAccount] = useState(null);
  const [accountError, setAccountError] = useState("");

  const {
    data: session,
    isPending,
    error: sessionError,
  } = authClient.useSession();

  const sessionUserId = session?.user.id;

  useEffect(() => {
    if (isPending || sessionError) {
      return;
    }

    if (!sessionUserId) {
      router.replace("/login");
      return;
    }

    let active = true;

    const loadAccount = async () => {
      try {
        const headers = await getAuthHeaders();

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/me`,
          {
            headers,
            cache: "no-store",
          },
        );

        const data = await response.json();

        if (!active) {
          return;
        }

        if (response.status === 401) {
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Unable to load your account.");
        }

        if (!dashboardNavigation[data.user?.role]) {
          throw new Error("Your account does not have a valid dashboard role.");
        }

        setAccount(data.user);
        setAccountError("");
      } catch (error) {
        if (active) {
          setAccountError(error.message || "Unable to load your dashboard.");
        }
      }
    };

    loadAccount();

    return () => {
      active = false;
    };
  }, [sessionUserId, isPending, sessionError, router]);

  if (sessionError || accountError) {
    return (
      <section className="flex min-h-screen items-center justify-center px-5">
        <div className="max-w-md rounded-3xl border border-stone-200 bg-white p-8 text-center">
          <h1 className="text-2xl font-bold">Unable to open your dashboard</h1>

          <p className="mt-4 leading-7 text-stone-600">
            {accountError || "Unable to check your login session."}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 cursor-pointer rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
          >
            Try again
          </button>

          <Link
            href="/"
            className="mt-4 block text-sm font-semibold text-stone-600 hover:text-stone-950"
          >
            Back to homepage
          </Link>
        </div>
      </section>
    );
  }

  if (isPending || !sessionUserId || !account || account.id !== sessionUserId) {
    return (
      <div
        role="status"
        className="flex min-h-screen flex-col items-center justify-center gap-4 px-5"
      >
        <LoaderCircle
          size={32}
          aria-hidden="true"
          className="animate-spin text-amber-700 motion-reduce:animate-none"
        />

        <p className="text-sm text-stone-600">Checking dashboard access...</p>
      </div>
    );
  }

  const links = dashboardNavigation[account.role];

  return (
    <DashboardContext.Provider
      value={{
        user: account,
        links,
        setUser: setAccount,
      }}
    >
      <div className="min-h-screen bg-[#faf8f3]">
        {menuOpen && (
          <button
            type="button"
            aria-label="Close dashboard navigation"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          />
        )}

        <aside
          id="dashboard-navigation"
          aria-label="Dashboard sidebar"
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#343b35] text-white transition-transform duration-300 motion-reduce:transition-none lg:translate-x-0 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex min-h-22 items-center justify-between border-b border-white/10 px-6">
            <Logo />

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close dashboard navigation"
              className="cursor-pointer rounded-lg p-2 text-stone-300 hover:bg-white/10 lg:hidden"
            >
              <X size={21} />
            </button>
          </div>

          <div className="px-6 pb-3 pt-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
              Your workspace
            </p>

            <p className="mt-2 text-sm font-semibold capitalize text-amber-300">
              {account.role} dashboard
            </p>
          </div>

          <nav
            aria-label="Dashboard navigation"
            className="flex-1 space-y-2 overflow-y-auto px-4 py-4"
          >
            {links.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-stone-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={20} aria-hidden="true" className={link.color} />

                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-5">
            <p className="truncate text-sm font-semibold">{account.name}</p>

            <p className="mt-1 truncate text-xs text-stone-400">
              {account.email}
            </p>

            <Link
              href="/"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200"
            >
              <ArrowLeft size={17} />
              Back to website
            </Link>
          </div>
        </aside>

        <div className="lg:pl-72">
          <header className="sticky top-0 z-30 flex min-h-22 items-center justify-between gap-4 border-b border-white/10 bg-[#343b35] px-5 text-white sm:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open dashboard navigation"
                aria-expanded={menuOpen}
                aria-controls="dashboard-navigation"
                className="cursor-pointer rounded-xl border border-white/20 p-2 lg:hidden"
              >
                <Menu size={22} />
              </button>

              <div>
                <p className="text-xs text-stone-300">EquipBridge workspace</p>

                <p className="mt-1 text-sm font-bold capitalize">
                  {account.role} dashboard
                </p>
              </div>
            </div>

            <UserMenu />
          </header>

          <main className="min-w-0 p-5 sm:p-8 xl:p-10">{children}</main>
        </div>
      </div>
    </DashboardContext.Provider>
  );
};

export default DashboardShell;
