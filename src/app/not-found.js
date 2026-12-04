import Link from "next/link";
import { ArrowUpRight, SearchX } from "lucide-react";

const NotFound = () => {
    return (
        <section className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center px-5 py-16 sm:px-8">
            <div className="w-full rounded-3xl border border-stone-200 bg-white p-8 text-center sm:p-12">
                <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                    <SearchX size={30} aria-hidden="true" />
                </span>

                <p className="mt-6 text-7xl font-extrabold tracking-tight text-amber-600 sm:text-8xl">
                    404
                </p>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
                    This page is out of reach.
                </h1>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-stone-600">
                    The link may be incorrect, or the page may have
                    moved. Let’s help you find your way.
                </p>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex min-h-12 items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
                    >
                        Back to homepage
                    </Link>

                    <Link
                        href="/all-equipment"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-stone-200 px-6 py-3 text-sm font-semibold hover:bg-stone-100"
                    >
                        Browse equipment

                        <ArrowUpRight
                            size={17}
                            aria-hidden="true"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default NotFound;