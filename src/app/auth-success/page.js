"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const AuthSuccessPage = () => {
    const router = useRouter();
    const handled = useRef(false);

    const {
        data: session,
        isPending,
        error,
        refetch,
    } = authClient.useSession();

    useEffect(() => {
        if (isPending || error || !session || handled.current) {
            return;
        }

        handled.current = true;

        toast.success("Logged in successfully!");

        router.replace("/");
        router.refresh();
    }, [session, isPending, error, router]);

    if (error) {
        return (
            <section className="mx-auto max-w-lg px-5 py-20 text-center">
                <h1 className="text-2xl font-bold">
                    Unable to check your account
                </h1>

                <p className="mt-3 text-stone-600">
                    Please try checking your session again.
                </p>

                <button
                    type="button"
                    onClick={() => refetch()}
                    className="mt-6 cursor-pointer rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
                >
                    Try again
                </button>
            </section>
        );
    }

    if (!isPending && !session) {
        return (
            <section className="mx-auto max-w-lg px-5 py-20 text-center">
                <h1 className="text-2xl font-bold">
                    Login was not completed
                </h1>

                <p className="mt-3 text-stone-600">
                    Return to the login page and try again.
                </p>

                <Link
                    href="/login"
                    className="mt-6 inline-block rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
                >
                    Back to login
                </Link>
            </section>
        );
    }

    return (
        <section
            role="status"
            className="flex min-h-80 flex-col items-center justify-center gap-4 px-5"
        >
            <LoaderCircle
                size={32}
                aria-hidden="true"
                className="animate-spin text-amber-700 motion-reduce:animate-none"
            />

            <p className="text-sm text-stone-600">
                Completing your login...
            </p>
        </section>
    );
};

export default AuthSuccessPage;