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

const MyBookings = () => {
  const { user } = useDashboard();

  const userId = user?.id;
  const role = user?.role;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (role !== "customer") {
      return;
    }

    let active = true;

    const controller = new AbortController();

    const loadBookings = async () => {
      setLoading(true);
      setError("");

      try {
        const headers = await getAuthHeaders();

        if (!active) {
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/customer/bookings`,
          {
            headers,
            cache: "no-store",
            signal: controller.signal,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load your bookings.");
        }

        if (active) {
          setBookings(data);
        }
      } catch (error) {
        if (active) {
          setError(error.message || "Unable to load your bookings.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadBookings();

    return () => {
      active = false;
      controller.abort();
    };
  }, [userId, role, reload]);

  if (role !== "customer") {
    return (
      <section className="rounded-3xl border border-stone-200 bg-white p-8">
        <h1 className="text-2xl font-bold">Customer access required</h1>

        <p className="mt-4 leading-7 text-stone-600">
          Only customers can access their rental bookings here.
        </p>
      </section>
    );
  }

  return (
    <section>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
            Customer workspace
          </p>

          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            My bookings
          </h1>

          <p className="mt-3 text-sm leading-7 text-stone-600">
            Track your equipment rentals, payment results, and booking status in
            one place.
          </p>
        </div>

        <Link
          href="/all-equipment"
          className="inline-flex min-h-12 items-center justify-center self-start rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300"
        >
          Browse equipment
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
              <CalendarDays size={21} aria-hidden="true" />
            </span>

            <h2 className="font-bold">
              Your rentals
              {!loading && !error && (
                <span className="ml-2 text-sm font-medium text-stone-500">
                  ({bookings.length})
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
            Loading your bookings...
          </div>
        ) : error ? (
          <div role="alert" className="px-6 py-14 text-center">
            <h3 className="text-lg font-bold">Unable to load bookings</h3>

            <p className="mt-3 text-sm text-stone-600">{error}</p>

            <button
              type="button"
              onClick={() => setReload((current) => current + 1)}
              className="mt-5 cursor-pointer rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
            >
              Try again
            </button>
          </div>
        ) : bookings.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <CalendarDays
              size={42}
              aria-hidden="true"
              className="mx-auto text-amber-700"
            />

            <h3 className="mt-5 text-xl font-bold">
              Your next project starts here
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-stone-600">
              You haven’t booked any equipment yet. Find what you need and
              complete checkout to see your rental here.
            </p>

            <Link
              href="/all-equipment"
              className="mt-6 inline-flex rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
            >
              Explore equipment
            </Link>
          </div>
        ) : (
          <div
            role="region"
            aria-label="Your rental bookings"
            tabIndex={0}
            className="overflow-x-auto"
          >
            <table className="w-full min-w-[1100px] text-left text-sm">
              <caption className="sr-only">
                Rental bookings belonging to your customer account
              </caption>

              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Equipment
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Start date
                  </th>
                  <th scope="col" className="px-6 py-4">
                    End date
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Booking date
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Total amount
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Payment
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Booking status
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Details
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-stone-100">
                {bookings.map((booking) => (
                  <tr
                    key={booking._id}
                    className="transition-colors hover:bg-amber-50/50"
                  >
                    <th
                      scope="row"
                      className="min-w-48 max-w-72 px-6 py-5 font-semibold"
                    >
                      <p className="break-words">{booking.equipmentName}</p>

                      <p className="mt-1 text-xs font-normal text-stone-500">
                        Quantity: {booking.quantity}
                      </p>
                    </th>

                    <td className="whitespace-nowrap px-6 py-5 text-stone-600">
                      {formatDate(booking.startDate)}
                    </td>

                    <td className="whitespace-nowrap px-6 py-5 text-stone-600">
                      {formatDate(booking.endDate)}
                    </td>

                    <td className="whitespace-nowrap px-6 py-5 text-stone-600">
                      {formatDate(booking.bookingDate)}
                    </td>

                    <td className="whitespace-nowrap px-6 py-5 font-semibold">
                      {new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: (booking.currency || "usd").toUpperCase(),
                      }).format(booking.totalAmount)}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                          paymentColors[booking.paymentStatus] ||
                          "bg-stone-100 text-stone-700"
                        }`}
                      >
                        {booking.paymentStatus || "Unknown"}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                          bookingColors[booking.bookingStatus] ||
                          "bg-stone-100 text-stone-700"
                        }`}
                      >
                        {booking.bookingStatus || "Unknown"}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      {booking.holdId ? (
                        <Link
                          href={`/payment/status/${booking.holdId}`}
                          className="whitespace-nowrap font-semibold text-amber-800 underline-offset-4 hover:underline"
                        >
                          Payment details
                        </Link>
                      ) : (
                        <span className="text-stone-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-5 text-xs leading-6 text-stone-500">
        Dates are displayed in UTC. Unpaid or expired checkout attempts do not
        create confirmed bookings.
      </p>

      <Link
        href="/payment/status"
        className="mt-3 inline-block text-sm font-semibold text-amber-800 underline-offset-4 hover:underline"
      >
        View unfinished checkout
      </Link>
    </section>
  );
};

export default MyBookings;
