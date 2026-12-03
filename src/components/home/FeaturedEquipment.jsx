import Link from "next/link";
import { ArrowUpRight, PackageSearch } from "lucide-react";
import EquipmentCard from "@/components/EquipmentCard";

const FeaturedEquipment = async () => {
  let equipment = [];
  let errorMessage = "";

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/equipment?limit=6`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      errorMessage = "Unable to load featured equipment right now.";
    } else {
      equipment = data;
    }
  } catch {
    errorMessage = "Unable to load featured equipment right now.";
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
            Featured equipment
          </p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Fresh finds for your next project.
          </h2>

          <p className="mt-4 max-w-xl leading-7 text-stone-600">
            Explore the latest approved equipment from our rental marketplace.
          </p>
        </div>

        <Link
          href="/all-equipment"
          className="inline-flex items-center gap-2 self-start text-sm font-bold text-amber-800 sm:shrink-0"
        >
          View all equipment
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>

      {errorMessage ? (
        <p
          role="alert"
          className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 text-sm text-stone-600"
        >
          {errorMessage}
        </p>
      ) : equipment.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-stone-200 bg-white px-6 py-14 text-center">
          <PackageSearch
            size={40}
            aria-hidden="true"
            className="mx-auto text-amber-700"
          />

          <h3 className="mt-5 text-xl font-bold">
            New possibilities are on the way
          </h3>

          <p className="mt-3 text-sm leading-7 text-stone-600">
            Approved equipment listings will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map((item) => (
            <EquipmentCard key={item._id} equipment={item} />
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedEquipment;
