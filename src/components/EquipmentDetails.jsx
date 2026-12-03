"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getAuthHeaders } from "@/lib/getAuthHeaders";
import FavoriteButton from "@/components/FavoriteButton";
import BookingModal from "@/components/BookingModal";

const EquipmentDetails = ({ id }) => {
  const router = useRouter();

  const {
    data: session,
    isPending,
    error: sessionError,
  } = authClient.useSession();

  const sessionUserId = session?.user.id;

  const [equipment, setEquipment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending || sessionError) {
      return;
    }

    if (!sessionUserId) {
      router.replace("/login");
      return;
    }

    let active = true;

    const loadEquipment = async () => {
      setLoading(true);
      setError("");

      try {
        const headers = await getAuthHeaders();

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/equipment/${id}`,
          {
            headers,
            cache: "no-store",
          },
        );

        const data = await response.json();

        if (!active) {
          return;
        }

        if (response.status === 401) {
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Unable to load equipment.");
        }

        setEquipment(data);
      } catch (error) {
        if (active) {
          setError(error.message || "Unable to load equipment.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadEquipment();

    return () => {
      active = false;
    };
  }, [id, sessionUserId, isPending, sessionError, router]);

  if (sessionError || error) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-2xl font-bold">Unable to open equipment</h1>

        <p className="mt-4 leading-7 text-stone-600">
          {error || "Unable to check your account. Please try again."}
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 cursor-pointer rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950"
        >
          Try again
        </button>

        <Link
          href="/all-equipment"
          className="ml-5 text-sm font-semibold text-amber-800"
        >
          Browse equipment
        </Link>
      </section>
    );
  }

  if (isPending || !sessionUserId || loading || !equipment) {
    return (
      <div
        role="status"
        className="flex min-h-80 items-center justify-center gap-3"
      >
        <LoaderCircle
          size={24}
          aria-hidden="true"
          className="animate-spin text-amber-700 motion-reduce:animate-none"
        />
        Loading equipment...
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <Link
        href="/all-equipment"
        className="text-sm font-semibold text-amber-800"
      >
        ← Back to equipment
      </Link>

      <div className="mt-7 grid items-start gap-8 lg:grid-cols-2">
        <Image
          src={equipment.image}
          alt={equipment.name}
          width={1200}
          height={900}
          unoptimized
          referrerPolicy="no-referrer"
          className="aspect-[4/3] w-full rounded-3xl bg-stone-100 object-contain"
        />

        <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
          <p className="text-sm font-semibold text-amber-800">
            {equipment.category}
          </p>

          <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            {equipment.name}
          </h1>

          <p className="mt-6 text-3xl font-extrabold">
            ${Number(equipment.rentalPrice).toFixed(2)}
          </p>

          <p className="mt-2 text-sm text-stone-500">
            USD · {equipment.rentalType} · per unit
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <BookingModal equipment={equipment} />
            <FavoriteButton equipmentId={equipment._id} />
          </div>

          <dl className="mt-7 grid grid-cols-2 gap-5 border-t border-stone-200 pt-6">
            {[
              ["Location", equipment.location],
              ["Units listed", equipment.availableQuantity],
              ["Condition", equipment.condition],
              ["Brand", equipment.brand],
              ["Model", equipment.model],
              ["Owner", equipment.ownerName],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-semibold text-stone-500">
                  {label}
                </dt>

                <dd className="mt-2 break-words text-sm font-semibold">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-xs leading-6 text-stone-500">
            Availability for your rental dates will be checked when booking.
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-8 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
        <div>
          <h2 className="text-xl font-bold">About this equipment</h2>

          <p className="mt-4 whitespace-pre-line break-words leading-8 text-stone-600">
            {equipment.description}
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold">Rental terms and conditions</h2>

          <p className="mt-4 whitespace-pre-line break-words leading-8 text-stone-600">
            {equipment.terms}
          </p>
        </div>
      </div>
    </section>
  );
};

export default EquipmentDetails;
