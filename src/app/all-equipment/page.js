import Link from "next/link";
import { PackageSearch } from "lucide-react";

export const metadata = {
  title: "All Equipment",
};

const AllEquipmentPage = async ({ searchParams }) => {
  const params = await searchParams;

  const search =
    typeof params.search === "string" ? params.search.trim() : "";

  const category =
    typeof params.category === "string" ? params.category.trim() : "";

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
      <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Find your next project partner
      </p>

      <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
        Explore equipment
      </h1>

      <p className="mt-4 max-w-xl leading-7 text-stone-600">
        Discover equipment for creative work, construction, events,
        and everything in between.
      </p>

      {(search || category) && (
        <div className="mt-7 flex flex-wrap items-center gap-3 text-sm">
          {search && (
            <span className="rounded-full border border-stone-200 bg-white px-4 py-2">
              Search: <span className="font-semibold">{search}</span>
            </span>
          )}

          {category && (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2">
              Category:{" "}
              <span className="font-semibold">{category}</span>
            </span>
          )}

          <Link
            href="/all-equipment"
            className="font-semibold text-amber-800 underline underline-offset-4"
          >
            Clear filters
          </Link>
        </div>
      )}

      <div className="mt-10 rounded-3xl border border-stone-200 bg-white px-6 py-16 text-center">
        <PackageSearch
          size={42}
          className="mx-auto text-amber-700"
          strokeWidth={1.5}
        />

        <h2 className="mt-5 text-xl font-bold">
          New equipment is on its way
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-stone-600">
          Check back soon to discover equipment for your next project.
        </p>
      </div>
    </section>
  );
};

export default AllEquipmentPage;