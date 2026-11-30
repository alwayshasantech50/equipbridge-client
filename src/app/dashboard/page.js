"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useDashboard } from "@/components/dashboard/DashboardShell";

const DashboardPage = () => {
    const { user, links } = useDashboard();
    const reduceMotion = useReducedMotion();

    const shortcuts = links.filter(
        (link) => link.href !== "/dashboard"
    );

    return (
        <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                Your workspace
            </p>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Welcome, {user.name}.
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-stone-600">
                Choose a section below to explore your EquipBridge dashboard.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {shortcuts.map((link, index) => {
                    const Icon = link.icon;

                    return (
                        <motion.div
                            key={link.href}
                            initial={{
                                opacity: 0,
                                y: reduceMotion ? 0 : 16,
                            }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.35,
                                delay: index * 0.06,
                            }}
                            whileHover={reduceMotion ? undefined : { y: -4 }}
                        >
                            <Link
                                href={link.href}
                                className="flex h-full flex-col rounded-3xl border border-stone-200 bg-white p-6 transition-shadow hover:shadow-md"
                            >
                                <span className="flex size-12 items-center justify-center rounded-2xl bg-[#343b35]">
                                    <Icon size={24} className={link.color} />
                                </span>

                                <h2 className="mt-5 text-lg font-bold">
                                    {link.name}
                                </h2>

                                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-800">
                                    Open section
                                    <ArrowUpRight size={17} />
                                </span>
                            </Link>
                        </motion.div>
                    );
                })}
            </div>

            <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <p className="text-sm leading-7 text-stone-700">
                    Your dashboard layout is ready. We’ll connect its forms,
                    tables, and analytics as we build each feature.
                </p>
            </div>
        </div>
    );
};

export default DashboardPage;