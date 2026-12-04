"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, LoaderCircle, RefreshCw } from "lucide-react";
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

const OwnerRentals = () => {
  const { user } = useDashboard();

  const userId = user?.id;
  const role = user?.role;

  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (role !== "owner") {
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
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/owner/rentals`,
          {
            headers,
            cache: "no-store",
            signal: controller.signal,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load your rentals.");
        }

        if (active) {
          setRentals(data);
        }
      } catch (error) {
        if (active) {
          setError(error.message || "Unable to load your rentals.");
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

  if (role !== "owner") {
    return (
      <section className="rounded-3xl border border-stone-200 bg-white p-8">
        <h1 className="text-2xl font-bold">Owner access required</h1>

        <p className="mt-4 leading-7 text-stone-600">
          Only equipment owners can access this section.
        </p>
      </section>
    );
  }

  return (
    <section>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
            Owner workspace
          </p>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            My equipment rentals
          </h1>

          <p className="mt-3 text-sm leading-7 text-stone-600">
            See who has booked your equipment, their rental dates, and the
            payment and booking statuses.
          </p>
        </div>

        <Link
          href="/dashboard/my-equipment"
          className="inline-flex min-h-12 items-center justify-center self-start rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300"
        >
          My equipment
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <CalendarDays size={21} aria-hidden="true" />
            </span>

            <h2 className="font-bold">
              Rental activity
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
            disabled={loading}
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
            Loading your equipment rentals...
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

            <h3 className="mt-5 text-xl font-bold">
              Your rental activity starts here
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-stone-600">
              Bookings will appear here when customers complete payment for your
              equipment.
            </p>

            <Link
              href="/dashboard/my-equipment"
              className="mt-6 inline-flex rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
            >
              View my equipment
            </Link>
          </div>
        ) : (
          <div
            role="region"
            aria-label="Rentals for your equipment"
            tabIndex={0}
            className="overflow-x-auto"
          >
            <table className="w-full min-w-[1100px] text-left text-sm">
              <caption className="sr-only">
                Customer bookings for equipment belonging to your account
              </caption>

              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Customer
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Equipment
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Rental duration
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Quantity
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Booking amount
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Payment
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Booking status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-stone-100">
                {rentals.map((rental) => (
                  <tr
                    key={rental._id}
                    className="transition-colors hover:bg-amber-50/50"
                  >
                    <td className="min-w-56 max-w-72 px-6 py-5">
                      <p className="break-words font-semibold">
                        {rental.customerName}
                      </p>

                      <p className="mt-1 break-all text-xs text-stone-500">
                        {rental.customerEmail}
                      </p>

                      {rental.contactNumber && (
                        <p className="mt-1 text-xs text-stone-600">
                          {rental.contactNumber}
                        </p>
                      )}
                    </td>

                    <th
                      scope="row"
                      className="min-w-44 max-w-64 px-6 py-5 font-semibold"
                    >
                      <p className="break-words">{rental.equipmentName}</p>
                    </th>

                    <td className="whitespace-nowrap px-6 py-5">
                      <p className="font-semibold">{rental.days} days</p>

                      <p className="mt-1 text-xs text-stone-500">
                        {formatDate(rental.startDate)}
                        {" → "}
                        {formatDate(rental.endDate)}
                      </p>
                    </td>

                    <td className="px-6 py-5 font-medium">{rental.quantity}</td>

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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-5 text-xs leading-6 text-stone-500">
        Rental dates use UTC calendar days. Only bookings for your equipment
        appear here.
      </p>
    </section>
  );
};

export default OwnerRentals;
