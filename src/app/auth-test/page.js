"use client";

import { useState } from "react";
import { getAuthHeaders } from "@/lib/getAuthHeaders";

const tests = [
    {
        label: "Check my account",
        path: "/api/me",
        mode: "valid",
    },
    {
        label: "Check Customer access",
        path: "/api/test/customer",
        mode: "valid",
    },
    {
        label: "Check Owner access",
        path: "/api/test/owner",
        mode: "valid",
    },
    {
        label: "Check Admin access",
        path: "/api/test/admin",
        mode: "valid",
    },
    {
        label: "Check missing token",
        path: "/api/me",
        mode: "missing",
    },
    {
        label: "Check invalid token",
        path: "/api/me",
        mode: "invalid",
    },
];

const AuthTestPage = () => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleTest = async (test) => {
        if (loading) {
            return;
        }

        setLoading(true);
        setResult(null);

        try {
            let headers = {};

            if (test.mode === "valid") {
                headers = await getAuthHeaders();
            }

            if (test.mode === "invalid") {
                headers = {
                    Authorization: "Bearer invalid-token",
                };
            }

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_SERVER_URL}${test.path}`,
                {
                    headers,
                    cache: "no-store",
                }
            );

            const data = await response.json();

            setResult({
                test: test.label,
                status: response.status,
                data,
            });
        } catch (error) {
            setResult({
                message: error.message || "Unable to complete the test.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                Development check
            </p>

            <h1 className="mt-3 text-3xl font-bold">
                Authentication and role tests
            </h1>

            <p className="mt-4 leading-7 text-stone-600">
                Log in before running the account and role checks.
                This temporary page will be removed before deployment.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {tests.map((test) => (
                    <button
                        key={test.label}
                        type="button"
                        onClick={() => handleTest(test)}
                        disabled={loading}
                        className="cursor-pointer rounded-xl border border-stone-300 bg-white px-5 py-4 text-left text-sm font-semibold transition-colors hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {test.label}
                    </button>
                ))}
            </div>

            <div
                aria-live="polite"
                className="mt-8 rounded-2xl bg-[#343b35] p-5 text-sm text-white"
            >
                {loading ? (
                    <p>Checking...</p>
                ) : result ? (
                    <pre className="whitespace-pre-wrap break-words">
                        {JSON.stringify(result, null, 2)}
                    </pre>
                ) : (
                    <p>Choose a test to see its result.</p>
                )}
            </div>
        </section>
    );
};

export default AuthTestPage;