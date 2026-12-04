"use client";

import Link from "next/link";
import { RefreshCw, TriangleAlert } from "lucide-react";

const PageError = ({ retry }) => {
    const handleRetry = () => {
        if (typeof retry === "function") {
            retry();
            return;
        }

        window.location.reload();
    };

    return (
        <section className="mx-auto flex min-h-[55vh] max-w-3xl items-center justify-center px-5 py-16 sm:px-8">
            <div className="w-full rounded-3xl border border-stone-200 bg-white p-8 text-center sm:p-12">
                <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
                    <TriangleAlert
                        size={30}
                        aria-hidden="true"
                    />
                </span>

                <p className="mt-6 text-xs font-bold uppercase tracking-widest text-amber-700">
                    A small interruption
                </p>

                <h1 className="mt-3 text-3xl font-extrabold tracking-tight">
                    We couldn’t load this page.
                </h1>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-stone-600">
                    Please try again. If the problem continues,
                    return to the homepage and open the page again.
                </p>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button
                        type="button"
                        onClick={handleRetry}
                        className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
                    >
                        <RefreshCw
                            size={17}
                            aria-hidden="true"
                        />

                        Try again
                    </button>

                    <Link
                        href="/"
                        className="inline-flex min-h-12 items-center justify-center rounded-xl border border-stone-200 px-6 py-3 text-sm font-semibold hover:bg-stone-100"
                    >
                        Back to homepage
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default PageError;