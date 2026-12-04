"use client";

import { useEffect, useState } from "react";
import { CalendarDays, LoaderCircle, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import { getAuthHeaders } from "@/lib/getAuthHeaders";
import { useDashboard } from "@/components/dashboard/DashboardShell";

const paymentColors = {
  paid: "bg-emerald-100 text-emerald-800",
  pending: "bg-amber-100 text-amber-900",
  failed: "bg-rose-100 text-rose-800",
  refunded: "bg-sky-100 text-sky-800",
};

const bookingColors = {
  confirmed: "bg-sky-100 text-sky-800",
  active: "bg-emerald-100 text-emerald-800",
  completed: "bg-stone-100 text-stone-700",
  cancelled: "bg-rose-100 text-rose-800",
};

const formatDate = (value) => {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
};

const AdminRentals = () => {
  const { user } = useDashboard();

  const userId = user?.id;
  const role = user?.role;

  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [updatingId, setUpdatingId] = useState("");

  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    if (role !== "admin") {
      return;
    }

    let active = true;
    const controller = new AbortController();

    const loadRentals = async () => {
      setLoading(true);
      setError("");

      try {
        const headers = await getAuthHeaders();

        if (!active) {
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/rentals`,
          {
            headers,
            cache: "no-store",
            signal: controller.signal,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load rental activity.");
        }

        if (active) {
          setRentals(data);
        }
      } catch (error) {
        if (active) {
          setError(error.message || "Unable to load rental activity.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadRentals();

    return () => {
      active = false;
      controller.abort();
    };
  }, [userId, role, reload]);

  const handleStatusChange = async (rental, status) => {
    if (updatingId) {
      return;
    }

    setUpdatingId(rental._id);

    try {
      const headers = await getAuthHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/rentals/${rental._id}/status`,
        {
          method: "PATCH",

          headers: {
            ...headers,
            "Content-Type": "application/json",
          },

          body: JSON.stringify({ status }),
          signal: AbortSignal.timeout(15000),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update this rental.");
      }

      toast.success(data.message);
      setReload((current) => current + 1);
    } catch (error) {
      toast.error(error.message || "Unable to update this rental.");

      setReload((current) => current + 1);
    } finally {
      setUpdatingId("");
    }
  };

  if (role !== "admin") {
    return (
      <section className="rounded-3xl border border-stone-200 bg-white p-8">
        <h1 className="text-2xl font-bold">Admin access required</h1>

        <p className="mt-4 leading-7 text-stone-600">
          Only administrators can access platform rental activity.
        </p>
      </section>
    );
  }

  return (
    <section>
      <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Admin workspace
      </p>

      <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">All rentals</h1>

      <p className="mt-3 text-sm leading-7 text-stone-600">
        Monitor customers, equipment owners, payments, and rental progress
        across EquipBridge.
      </p>

      <div className="mt-8 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <CalendarDays size={21} aria-hidden="true" />
            </span>

            <h2 className="font-bold">
              Platform rentals
              {!loading && !error && (
                <span className="ml-2 text-sm font-medium text-stone-500">
                  ({rentals.length})
                </span>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setReload((current) => current + 1)}
            disabled={loading || Boolean(updatingId)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-200 px-3 py-2 text-sm font-semibold transition-colors hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw size={16} aria-hidden="true" />
            Refresh
          </button>
        </div>

        {loading ? (
          <div
            role="status"
            className="flex items-center justify-center gap-3 px-6 py-16 text-sm text-stone-600"
          >
            <LoaderCircle
              size={22}
              aria-hidden="true"
              className="animate-spin text-amber-700 motion-reduce:animate-none"
            />
            Loading platform rentals...
          </div>
        ) : error ? (
          <div role="alert" className="px-6 py-14 text-center">
            <h3 className="text-lg font-bold">Unable to load rentals</h3>

            <p className="mt-3 text-sm text-stone-600">{error}</p>

            <button
              type="button"
              onClick={() => setReload((current) => current + 1)}
              className="mt-5 cursor-pointer rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
            >
              Try again
            </button>
          </div>
        ) : rentals.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <CalendarDays
              size={42}
              aria-hidden="true"
              className="mx-auto text-amber-700"
            />

            <h3 className="mt-5 text-xl font-bold">No rentals yet</h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-stone-600">
              Rental records will appear here after customers complete their
              equipment payments.
            </p>
          </div>
        ) : (
          <div
            role="region"
            aria-label="All platform rentals"
            tabIndex={0}
            className="overflow-x-auto"
          >
            <table className="w-full min-w-[1400px] text-left text-sm">
              <caption className="sr-only">
                All equipment rental bookings across EquipBridge
              </caption>

              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Customer
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Owner
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Equipment
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Rental duration
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Payment
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Booking status
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-stone-100">
                {rentals.map((rental) => {
                  const startDate = rental.startDate?.slice(0, 10);
                  const endDate = rental.endDate?.slice(0, 10);
                  const hasDates = Boolean(startDate && endDate);
                  const paid = rental.paymentStatus === "paid";

                  const canActivate =
                    hasDates &&
                    paid &&
                    rental.bookingStatus === "confirmed" &&
                    startDate <= today &&
                    endDate > today;

                  const canComplete =
                    hasDates &&
                    paid &&
                    ["confirmed", "active"].includes(rental.bookingStatus) &&
                    endDate <= today;

                  const updating = updatingId === rental._id;

                  return (
                    <tr
                      key={rental._id}
                      className="transition-colors hover:bg-amber-50/50"
                    >
                      <td className="min-w-48 max-w-64 px-6 py-5">
                        <p className="break-words font-semibold">
                          {rental.customerName}
                        </p>

                        <p className="mt-1 break-all text-xs text-stone-500">
                          {rental.customerEmail}
                        </p>
                      </td>

                      <td className="min-w-48 max-w-64 px-6 py-5">
                        <p className="break-words font-semibold">
                          {rental.ownerName}
                        </p>

                        <p className="mt-1 break-all text-xs text-stone-500">
                          {rental.ownerEmail}
                        </p>
                      </td>

                      <th
                        scope="row"
                        className="min-w-44 max-w-64 px-6 py-5 font-semibold"
                      >
                        <p className="break-words">{rental.equipmentName}</p>

                        <p className="mt-1 text-xs font-normal text-stone-500">
                          Quantity: {rental.quantity}
                        </p>
                      </th>

                      <td className="whitespace-nowrap px-6 py-5">
                        <p className="font-semibold">{rental.days} days</p>

                        <p className="mt-1 text-xs text-stone-500">
                          {formatDate(rental.startDate)}
                          {" → "}
                          {formatDate(rental.endDate)}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 font-semibold">
                        {new Intl.NumberFormat("en-US", {
                          style: "currency",
                          currency: (rental.currency || "usd").toUpperCase(),
                        }).format(rental.totalAmount)}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                            paymentColors[rental.paymentStatus] ||
                            "bg-stone-100 text-stone-700"
                          }`}
                        >
                          {rental.paymentStatus || "Unknown"}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                            bookingColors[rental.bookingStatus] ||
                            "bg-stone-100 text-stone-700"
                          }`}
                        >
                          {rental.bookingStatus || "Unknown"}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        {canActivate || canComplete ? (
                          <button
                            type="button"
                            disabled={Boolean(updatingId)}
                            onClick={() =>
                              handleStatusChange(
                                rental,
                                canActivate ? "active" : "completed",
                              )
                            }
                            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-stone-200 px-4 py-2 text-xs font-bold hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {updating && (
                              <LoaderCircle
                                size={15}
                                aria-hidden="true"
                                className="animate-spin motion-reduce:animate-none"
                              />
                            )}

                            {updating
                              ? "Updating..."
                              : canActivate
                                ? "Mark Active"
                                : "Mark Completed"}
                          </button>
                        ) : (
                          <span className="whitespace-nowrap text-xs font-medium text-stone-500">
                            {paid &&
                            rental.bookingStatus === "confirmed" &&
                            hasDates &&
                            startDate > today
                              ? "Not started yet"
                              : "No action available"}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-5 text-xs leading-6 text-stone-500">
        Dates use UTC. Paid rentals can be marked Active during their rental
        period and Completed on or after their return date.
      </p>
    </section>
  );
};

export default AdminRentals;
