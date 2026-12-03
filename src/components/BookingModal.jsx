"use client";

import { useRef, useState } from "react";
import { CalendarDays, LoaderCircle, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getAuthHeaders } from "@/lib/getAuthHeaders";

const BookingModal = ({ equipment }) => {
  const { data: session } = authClient.useSession();

  const dialogRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState(null);
  const [formError, setFormError] = useState("");

  const today = new Date().toISOString().slice(0, 10);

  const handleOpen = () => {
    setQuote(null);
    setFormError("");
    dialogRef.current.showModal();
  };

  const handleCheckRental = async (event) => {
    event.preventDefault();

    if (loading) {
      return;
    }

    setFormError("");
    setQuote(null);

    const form = event.currentTarget;

    const rental = {
      startDate: form.elements.startDate.value,
      endDate: form.elements.endDate.value,
      quantity: Number(form.elements.quantity.value),
      contactNumber: form.elements.contactNumber.value.trim(),
      deliveryAddress: form.elements.deliveryAddress.value.trim(),
      notes: form.elements.notes.value.trim(),
    };

    if (
      !rental.startDate ||
      !rental.endDate ||
      !rental.contactNumber ||
      !rental.deliveryAddress
    ) {
      setFormError("Please complete the required rental fields.");
      return;
    }

    if (rental.endDate <= rental.startDate) {
      setFormError("Return date must be after the start date.");
      return;
    }

    if (!Number.isInteger(rental.quantity) || rental.quantity < 1) {
      setFormError("Please enter a valid whole-number quantity.");
      return;
    }

    setLoading(true);

    try {
      const headers = await getAuthHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/equipment/${equipment._id}/quote`,
        {
          method: "POST",

          headers: {
            ...headers,
            "Content-Type": "application/json",
          },

          body: JSON.stringify(rental),
          signal: AbortSignal.timeout(15000),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setFormError(data.message || "Unable to check this rental.");
        return;
      }

      setQuote(data);
    } catch {
      setFormError("Unable to check this rental. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (session?.user.role !== "customer") {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        disabled={equipment.availableQuantity < 1}
        className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <CalendarDays size={18} aria-hidden="true" />
        Book now
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="booking-title"
        aria-describedby="booking-description"
        onCancel={(event) => {
          if (loading) {
            event.preventDefault();
          }
        }}
        className="m-auto max-h-[90vh] w-11/12 max-w-2xl overflow-y-auto rounded-3xl border-0 bg-white p-0 text-stone-900 shadow-xl backdrop:bg-black/50"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                Plan your rental
              </p>

              <h2 id="booking-title" className="mt-3 text-2xl font-extrabold">
                {equipment.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current.close()}
              disabled={loading}
              aria-label="Close booking"
              className="cursor-pointer rounded-xl bg-stone-100 p-2 hover:bg-stone-200 disabled:opacity-50"
            >
              <X size={21} />
            </button>
          </div>

          <p
            id="booking-description"
            className="mt-4 text-sm leading-7 text-stone-600"
          >
            Choose your dates and quantity to check availability and the total
            rental price.
          </p>

          <p className="mt-3 text-sm font-semibold text-amber-800">
            ${Number(equipment.rentalPrice).toFixed(2)} USD ·{" "}
            {equipment.rentalType} · per unit
          </p>

          <form
            onSubmit={handleCheckRental}
            onChange={() => {
              setQuote(null);
              setFormError("");
            }}
            className="mt-6"
          >
            <fieldset disabled={loading} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rental-start"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Rental start date
                  </label>

                  <input
                    id="rental-start"
                    name="startDate"
                    type="date"
                    min={today}
                    required
                    className="input h-12 w-full rounded-xl border-stone-300 bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rental-end"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Return date
                  </label>

                  <input
                    id="rental-end"
                    name="endDate"
                    type="date"
                    min={today}
                    required
                    className="input h-12 w-full rounded-xl border-stone-300 bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rental-quantity"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Required quantity
                  </label>

                  <input
                    id="rental-quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    max={equipment.availableQuantity}
                    step="1"
                    defaultValue={1}
                    required
                    className="input h-12 w-full rounded-xl border-stone-300 bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rental-contact"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Contact number
                  </label>

                  <input
                    id="rental-contact"
                    name="contactNumber"
                    type="tel"
                    autoComplete="tel"
                    defaultValue={session.user.phone || ""}
                    minLength={6}
                    maxLength={30}
                    placeholder="+880 1XXXXXXXXX"
                    required
                    className="input h-12 w-full rounded-xl border-stone-300 bg-white"
                  />
                </div>
              </div>

              <p className="text-xs leading-6 text-stone-500">
                Dates use UTC calendar days. The return date is not charged.
                Weekly rentals use 7-day blocks; monthly rentals use 30-day
                blocks, rounded up.
              </p>

              <div>
                <label
                  htmlFor="rental-address"
                  className="mb-2 block text-sm font-semibold"
                >
                  Delivery address
                </label>

                <textarea
                  id="rental-address"
                  name="deliveryAddress"
                  autoComplete="street-address"
                  defaultValue={session.user.address || ""}
                  rows={3}
                  maxLength={500}
                  required
                  className="textarea w-full rounded-xl border-stone-300 bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="rental-notes"
                  className="mb-2 block text-sm font-semibold"
                >
                  Additional notes
                </label>

                <textarea
                  id="rental-notes"
                  name="notes"
                  rows={3}
                  maxLength={1000}
                  placeholder="Optional instructions or questions"
                  className="textarea w-full rounded-xl border-stone-300 bg-white"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium leading-6 text-rose-800"
                >
                  {formError}
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading && (
                  <LoaderCircle
                    size={18}
                    aria-hidden="true"
                    className="animate-spin motion-reduce:animate-none"
                  />
                )}

                {loading
                  ? "Checking availability..."
                  : "Check availability and price"}
              </button>
            </fieldset>
          </form>

          {quote && (
            <section
              aria-live="polite"
              className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5"
            >
              <h3 className="font-bold text-emerald-900">Your rental quote</h3>

              <p className="mt-2 text-sm text-stone-700">
                {quote.equipmentName}
              </p>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt>Rental duration</dt>
                  <dd className="font-semibold">{quote.days} days</dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt>Billable periods</dt>
                  <dd className="font-semibold">
                    {quote.periods} × {quote.rentalType}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt>Price per period, per unit</dt>
                  <dd className="font-semibold">
                    ${quote.unitPrice.toFixed(2)}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt>Quantity</dt>
                  <dd className="font-semibold">{quote.quantity}</dd>
                </div>

                <div className="flex justify-between gap-4 border-t border-emerald-200 pt-3 text-base font-extrabold">
                  <dt>Total rental amount</dt>
                  <dd>${quote.totalAmount.toFixed(2)} USD</dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-6 text-stone-600">
                Quote only. No payment or reservation has been made.
                Availability and pricing must be checked again at checkout.
              </p>
            </section>
          )}
        </div>
      </dialog>
    </>
  );
};

export default BookingModal;
