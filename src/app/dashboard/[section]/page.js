"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Construction } from "lucide-react";
import { useDashboard } from "@/components/dashboard/DashboardShell";

const DashboardSectionPage = () => {
    const { section } = useParams();
    const { links } = useDashboard();

    const currentSection = links.find(
        (link) => link.href === `/dashboard/${section}`
    );

    if (!currentSection) {
        return (
            <section className="rounded-3xl border border-stone-200 bg-white p-8">
                <h1 className="text-2xl font-bold">
                    Section unavailable
                </h1>

                <p className="mt-4 leading-7 text-stone-600">
                    This section does not exist or is not available for your role.
                </p>

                <Link
                    href="/dashboard"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-amber-800"
                >
                    <ArrowLeft size={18} />
                    Back to overview
                </Link>
            </section>
        );
    }

    return (
        <section>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                Dashboard
            </p>

            <h1 className="mt-3 text-3xl font-bold">
                {currentSection.name}
            </h1>

            <div className="mt-8 rounded-3xl border border-stone-200 bg-white px-6 py-14 text-center">
                <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                    <Construction size={30} />
                </span>

                <h2 className="mt-5 text-xl font-bold">
                    This section is being prepared
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-stone-600">
                    Navigation is ready. We’ll add the working features for this
                    section in the upcoming steps.
                </p>

                <Link
                    href="/dashboard"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-800"
                >
                    <ArrowLeft size={17} />
                    Back to overview
                </Link>
            </div>
        </section>
    );
};

export default DashboardSectionPage;