import Link from "next/link";
import { PackageSearch, Search } from "lucide-react";
import EquipmentCard from "@/components/EquipmentCard";

export const metadata = {
  title: "All Equipment",
};

const categories = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
  "Event Equipment",
];

const getText = (value) => {
  return typeof value === "string" ? value : "";
};

const AllEquipmentPage = async ({ searchParams }) => {
  const params = await searchParams;

  const filters = {
    search: getText(params.search),
    category: getText(params.category),
    rentalType: getText(params.rentalType),
    minPrice: getText(params.minPrice),
    maxPrice: getText(params.maxPrice),
    availability: getText(params.availability),
    sort: getText(params.sort) || "recent",
  };

  const query = new URLSearchParams();

  for (const [name, value] of Object.entries(filters)) {
    if (value) {
      query.set(name, value);
    }
  }

  let equipment = [];
  let errorMessage = "";

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/equipment?${query.toString()}`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      errorMessage = data.message || "Unable to load equipment.";
    } else {
      equipment = data;
    }
  } catch {
    errorMessage =
      "Unable to load equipment right now. Please try again shortly.";
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Explore the marketplace
      </p>

      <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
        Find your next <span className="text-amber-700">possibility.</span>
      </h1>

      <p className="mt-5 max-w-2xl leading-8 text-stone-600">
        Discover approved equipment for projects, events, work, and
        everyday tasks. Choose the tools that fit your plans.
      </p>

      <form
        key={query.toString()}
        action="/all-equipment"
        method="GET"
        className="mt-9 rounded-3xl border border-stone-200 bg-white p-5 sm:p-6"
      >
        <div>
          <label
            htmlFor="catalogue-search"
            className="mb-2 block text-sm font-semibold"
          >
            Search equipment
          </label>

          <div className="relative">
            <Search
              size={19}
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
            />

            <input
              id="catalogue-search"
              name="search"
              type="search"
              defaultValue={filters.search}
              maxLength={80}
              placeholder="Search by equipment name, location, or category"
              className="input h-12 w-full rounded-xl border-stone-300 bg-white pl-12"
            />
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label
              htmlFor="catalogue-category"
              className="mb-2 block text-sm font-semibold"
            >
              Category
            </label>

            <select
              id="catalogue-category"
              name="category"
              defaultValue={filters.category}
              className="select h-12 w-full rounded-xl border-stone-300 bg-white"
            >
              <option value="">All categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="catalogue-rental-type"
              className="mb-2 block text-sm font-semibold"
            >
              Rental type
            </label>

            <select
              id="catalogue-rental-type"
              name="rentalType"
              defaultValue={filters.rentalType}
              className="select h-12 w-full rounded-xl border-stone-300 bg-white"
            >
              <option value="">All rental types</option>
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="catalogue-availability"
              className="mb-2 block text-sm font-semibold"
            >
              Availability
            </label>

            <select
              id="catalogue-availability"
              name="availability"
              defaultValue={filters.availability}
              className="select h-12 w-full rounded-xl border-stone-300 bg-white"
            >
              <option value="">All availability</option>
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="catalogue-min-price"
              className="mb-2 block text-sm font-semibold"
            >
              Minimum price (USD)
            </label>

            <input
              id="catalogue-min-price"
              name="minPrice"
              type="number"
              min="0"
              step="0.01"
              defaultValue={filters.minPrice}
              placeholder="No minimum"
              className="input h-12 w-full rounded-xl border-stone-300 bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="catalogue-max-price"
              className="mb-2 block text-sm font-semibold"
            >
              Maximum price (USD)
            </label>

            <input
              id="catalogue-max-price"
              name="maxPrice"
              type="number"
              min="0"
              step="0.01"
              defaultValue={filters.maxPrice}
              placeholder="No maximum"
              className="input h-12 w-full rounded-xl border-stone-300 bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="catalogue-sort"
              className="mb-2 block text-sm font-semibold"
            >
              Sort by
            </label>

            <select
              id="catalogue-sort"
              name="sort"
              defaultValue={filters.sort}
              className="select h-12 w-full rounded-xl border-stone-300 bg-white"
            >
              <option value="recent">Recently added</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300"
          >
            Apply filters
          </button>

          <Link
            href="/all-equipment"
            className="text-sm font-semibold text-stone-600 underline-offset-4 hover:underline"
          >
            Clear all
          </Link>
        </div>

        <p className="mt-4 text-xs leading-6 text-stone-500">
          Prices are per unit for the listed rental type. Availability
          currently reflects listed stock; rental dates will be checked
          during booking.
        </p>
      </form>

      {errorMessage ? (
        <div
          role="alert"
          className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm leading-7 text-rose-900"
        >
          {errorMessage}
        </div>
      ) : (
        <>
          <p className="mb-6 mt-9 text-sm text-stone-600">
            {equipment.length} matching listings
          </p>

          {equipment.length === 0 ? (
            <div className="rounded-3xl border border-stone-200 bg-white px-6 py-16 text-center">
              <PackageSearch
                size={42}
                aria-hidden="true"
                className="mx-auto text-amber-700"
              />

              <h2 className="mt-5 text-xl font-bold">
                No equipment matches your search
              </h2>

              <p className="mt-3 text-sm leading-7 text-stone-600">
                Try another search or clear your filters.
              </p>

              <Link
                href="/all-equipment"
                className="mt-5 inline-block font-semibold text-amber-800"
              >
                Clear filters
              </Link>
            </div>
          ) : (
            <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {equipment.map((item) => (
                <EquipmentCard key={item._id} equipment={item} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default AllEquipmentPage;