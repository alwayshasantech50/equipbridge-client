"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useDashboard } from "@/components/dashboard/DashboardShell";
import OwnerAnalytics from "@/components/dashboard/OwnerAnalytics";
import AdminAnalytics from "@/components/dashboard/AdminAnalytics";

const DashboardPage = () => {
    const { user, links } = useDashboard();
    const reduceMotion = useReducedMotion();

    const shortcuts = links.filter(
        (link) => link.href !== "/dashboard"
    );

    const owner = user.role === "owner";
    const admin = user.role === "admin";

    const description = admin
        ? "Monitor platform users, equipment, rental activity, and verified payments."
        : owner
            ? "Track your equipment, rental activity, and payments from your business overview."
            : "Choose a section below to explore your EquipBridge dashboard.";

    return (
        <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                Your workspace
            </p>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Welcome, {user.name}.
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-stone-600">
                {description}
            </p>

            {owner && (
                <OwnerAnalytics key={user.id} />
            )}

            {admin && (
                <AdminAnalytics key={user.id} />
            )}

            <section className="mt-10">
                <h2 className="text-xl font-bold">
                    Quick access
                </h2>

                <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {shortcuts.map((link, index) => {
                        const Icon = link.icon;

                        return (
                            <motion.div
                                key={link.href}
                                initial={
                                    reduceMotion
                                        ? false
                                        : {
                                            opacity: 0,
                                            y: 16,
                                        }
                                }
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                transition={{
                                    duration: 0.35,
                                    delay: index * 0.06,
                                }}
                                whileHover={
                                    reduceMotion
                                        ? undefined
                                        : { y: -4 }
                                }
                            >
                                <Link
                                    href={link.href}
                                    className="flex h-full flex-col rounded-3xl border border-stone-200 bg-white p-6 transition-shadow hover:shadow-md"
                                >
                                    <span className="flex size-12 items-center justify-center rounded-2xl bg-[#343b35]">
                                        <Icon
                                            size={24}
                                            className={link.color}
                                            aria-hidden="true"
                                        />
                                    </span>

                                    <h3 className="mt-5 text-lg font-bold">
                                        {link.name}
                                    </h3>

                                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-800">
                                        Open section

                                        <ArrowUpRight
                                            size={17}
                                            aria-hidden="true"
                                        />
                                    </span>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
};

export default DashboardPage;