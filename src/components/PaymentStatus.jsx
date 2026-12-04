"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getAuthHeaders } from "@/lib/getAuthHeaders";

const primaryButton =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300 disabled:opacity-50";

const secondaryButton =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold transition-colors hover:bg-stone-100 disabled:opacity-50";

const PaymentStatus = ({ id = null }) => {
  const router = useRouter();

  const {
    data: session,
    isPending,
    error: sessionError,
    refetch,
  } = authClient.useSession();

  const userId = session?.user.id;

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [cancelling, setCancelling] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    if (isPending || sessionError) {
      return;
    }

    if (!userId) {
      router.replace("/login");
      return;
    }

    let active = true;

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 45000);

    const loadCheckout = async () => {
      setLoading(true);
      setError("");
      setConfirmCancel(false);

      try {
        const headers = await getAuthHeaders();

        if (!active) {
          return;
        }

        const endpoint = id ? "/api/checkout/" + id : "/api/checkout/current";

        const response = await fetch(
          process.env.NEXT_PUBLIC_SERVER_URL + endpoint,
          {
            headers,
            cache: "no-store",
            signal: controller.signal,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to check this payment.");
        }

        if (!active) {
          return;
        }

        if (!id && data.holdId) {
          router.replace("/payment/status/" + data.holdId);

          return;
        }

        setResult(id ? data : { status: "none" });
      } catch (error) {
        if (active) {
          setError(
            error.name === "AbortError"
              ? "The request took too long. Please try again."
              : error.message || "Unable to check this payment.",
          );
        }
      } finally {
        clearTimeout(timeout);

        if (active) {
          setLoading(false);
        }
      }
    };

    loadCheckout();

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [id, userId, isPending, sessionError, reload, router]);

  const handleCancel = async () => {
    if (cancelling || loading) {
      return;
    }

    setCancelling(true);
    setError("");

    try {
      const headers = await getAuthHeaders();

      const response = await fetch(
        process.env.NEXT_PUBLIC_SERVER_URL + "/api/checkout/" + id + "/cancel",
        {
          method: "POST",
          headers,
          signal: AbortSignal.timeout(45000),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to cancel checkout.");
      }

      setResult(data);
      setConfirmCancel(false);
    } catch (error) {
      setError(
        error.message ||
          "Cancellation could not be verified. Refresh the status.",
      );
    } finally {
      setCancelling(false);
    }
  };

  const issue = sessionError
    ? "Unable to check your account. Please try again."
    : error;

  const paid = result?.status === "paid";
  const pending = result?.status === "pending";
  const expired = result?.status === "expired";

  const titles = {
    paid: "Payment successful.",
    pending: "Your checkout is waiting.",
    expired: "This checkout is closed.",
    none: "No unfinished checkout.",
  };

  return (
    <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-20">
      <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
          EquipBridge payments
        </p>

        {issue ? (
          <div role="alert" className="mt-6">
            <h1 className="text-2xl font-extrabold">Unable to check payment</h1>

            <p className="mt-4 text-sm leading-7 text-rose-700">{issue}</p>

            <button
              type="button"
              disabled={cancelling}
              onClick={() => {
                if (sessionError) {
                  refetch();
                } else {
                  setReload((current) => current + 1);
                }
              }}
              className={primaryButton + " mt-6"}
            >
              Try again
            </button>
          </div>
        ) : isPending || !userId || loading || !result ? (
          <div
            role="status"
            className="mt-8 flex items-center gap-3 text-stone-600"
          >
            <LoaderCircle
              size={23}
              aria-hidden="true"
              className="animate-spin motion-reduce:animate-none"
            />
            Checking your account and checkout...
          </div>
        ) : (
          <>
            <span
              className={
                "mt-7 inline-flex size-14 items-center justify-center rounded-2xl " +
                (paid
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-800")
              }
            >
              {paid ? (
                <CheckCircle2 size={28} aria-hidden="true" />
              ) : (
                <CreditCard size={28} aria-hidden="true" />
              )}
            </span>

            <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">
              {titles[result.status] || "Checkout status"}
            </h1>

            <p className="mt-4 text-sm leading-7 text-stone-600">
              {paid
                ? "Your payment has been verified and your equipment booking is confirmed."
                : pending
                  ? "Complete your payment to confirm the booking. You can resume or cancel an unpaid checkout below."
                  : expired
                    ? "Stripe confirmed this checkout expired or was cancelled. Its stock reservation has been released."
                    : "You have no unfinished checkout. Browse equipment to start a rental."}
            </p>

            {result.equipmentName && (
              <dl className="mt-7 space-y-4 rounded-2xl bg-stone-50 p-5 text-sm">
                <div>
                  <dt className="text-stone-500">Equipment</dt>

                  <dd className="mt-1 font-bold">{result.equipmentName}</dd>
                </div>

                <div>
                  <dt className="text-stone-500">Rental dates</dt>

                  <dd className="mt-1 font-medium">
                    {result.startDate.slice(0, 10)}
                    {" → "}
                    {result.endDate.slice(0, 10)}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt>Quantity</dt>
                  <dd>{result.quantity}</dd>
                </div>

                <div className="flex justify-between gap-4 border-t border-stone-200 pt-4 font-bold">
                  <dt>Total amount</dt>

                  <dd>
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                    }).format(result.totalAmount)}
                    {" USD"}
                  </dd>
                </div>

                {paid && (
                  <>
                    <div>
                      <dt className="text-stone-500">Booking ID</dt>

                      <dd className="mt-1 break-all">{result.bookingId}</dd>
                    </div>

                    <div>
                      <dt className="text-stone-500">Transaction ID</dt>

                      <dd className="mt-1 break-all">{result.transactionId}</dd>
                    </div>
                  </>
                )}
              </dl>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              {pending && result.checkoutURL && (
                <button
                  type="button"
                  disabled={cancelling}
                  onClick={() => window.location.assign(result.checkoutURL)}
                  className={primaryButton}
                >
                  Resume Stripe Checkout
                </button>
              )}

              {id && (
                <button
                  type="button"
                  disabled={cancelling}
                  onClick={() => setReload((current) => current + 1)}
                  className={secondaryButton}
                >
                  <RefreshCw size={17} aria-hidden="true" />
                  Refresh status
                </button>
              )}

              {(paid || expired || result.status === "none") && (
                <Link href="/all-equipment" className={primaryButton}>
                  Browse equipment
                </Link>
              )}

              <Link href="/dashboard" className={secondaryButton}>
                Dashboard
              </Link>
            </div>

            {pending && !result.checkoutURL && (
              <p className="mt-5 text-sm leading-7 text-stone-600">
                Payment is still being verified. Refresh the status shortly.
              </p>
            )}

            {pending && result.canCancel && (
              <div className="mt-7 border-t border-stone-200 pt-5">
                {!confirmCancel ? (
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(true)}
                    className="cursor-pointer text-sm font-semibold text-rose-700 hover:underline"
                  >
                    Cancel this checkout
                  </button>
                ) : (
                  <>
                    <p className="text-sm leading-7 text-stone-600">
                      Cancel the unpaid checkout and release its stock
                      reservation?
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={cancelling}
                        onClick={handleCancel}
                        className={secondaryButton}
                      >
                        {cancelling
                          ? "Checking cancellation..."
                          : "Yes, cancel checkout"}
                      </button>

                      <button
                        type="button"
                        disabled={cancelling}
                        onClick={() => setConfirmCancel(false)}
                        className={secondaryButton}
                      >
                        Keep checkout
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default PaymentStatus;
