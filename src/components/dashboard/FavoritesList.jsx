"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { getAuthHeaders } from "@/lib/getAuthHeaders";
import { useDashboard } from "@/components/dashboard/DashboardShell";

const FavoritesList = () => {
  const { user } = useDashboard();

  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (user.role !== "customer") {
      return;
    }

    let active = true;

    const loadFavorites = async () => {
      setLoading(true);
      setError("");

      try {
        const headers = await getAuthHeaders();

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/favorites`,
          {
            headers,
            cache: "no-store",
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load favorites.");
        }

        if (active) {
          setFavorites(data);
        }
      } catch (error) {
        if (active) {
          setError(error.message || "Unable to load favorites.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadFavorites();

    return () => {
      active = false;
    };
  }, [user.id, user.role, reload]);

  const handleRemove = async (equipmentId) => {
    if (removingId) {
      return;
    }

    setRemovingId(equipmentId);

    try {
      const headers = await getAuthHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/favorites/${equipmentId}`,
        {
          method: "DELETE",
          headers,
        },
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Unable to remove favorite.");
        return;
      }

      setFavorites((current) =>
        current.filter((favorite) => favorite.equipmentId !== equipmentId),
      );

      toast.success("Favorite removed.");
    } catch (error) {
      toast.error(error.message || "Unable to remove favorite.");
    } finally {
      setRemovingId("");
    }
  };

  if (user.role !== "customer") {
    return (
      <section className="rounded-3xl border border-stone-200 bg-white p-8">
        <h1 className="text-2xl font-bold">Customer access required</h1>

        <p className="mt-4 text-stone-600">
          Favorites are available to Customer accounts.
        </p>
      </section>
    );
  }

  return (
    <section>
      <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Customer workspace
      </p>

      <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
        Your favorites
      </h1>

      <p className="mt-4 leading-7 text-stone-600">
        Keep equipment you like in one place for your next project.
      </p>

      <div className="mt-8 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        {loading ? (
          <div
            role="status"
            className="flex items-center justify-center gap-3 py-16 text-sm text-stone-600"
          >
            <LoaderCircle
              size={22}
              aria-hidden="true"
              className="animate-spin text-amber-700 motion-reduce:animate-none"
            />
            Loading favorites...
          </div>
        ) : error ? (
          <div role="alert" className="px-6 py-14 text-center">
            <p className="text-sm text-stone-600">{error}</p>

            <button
              type="button"
              onClick={() => setReload((current) => current + 1)}
              className="mt-5 cursor-pointer rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950"
            >
              Try again
            </button>
          </div>
        ) : favorites.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <Heart
              size={42}
              aria-hidden="true"
              className="mx-auto text-rose-600"
            />

            <h2 className="mt-5 text-xl font-bold">Save something for later</h2>

            <p className="mt-3 text-sm leading-7 text-stone-600">
              Open an equipment listing and add it to your favorites.
            </p>

            <Link
              href="/all-equipment"
              className="mt-6 inline-block rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
            >
              Explore equipment
            </Link>
          </div>
        ) : (
          <div
            role="region"
            aria-label="Your favorite equipment"
            tabIndex={0}
            className="overflow-x-auto"
          >
            <table className="w-full min-w-[800px] text-left text-sm">
              <caption className="sr-only">
                Equipment saved by your Customer account
              </caption>

              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Equipment
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Rental price
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Listing status
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-stone-100">
                {favorites.map((favorite) => (
                  <tr key={favorite._id}>
                    <th scope="row" className="px-6 py-5">
                      <p className="font-semibold">
                        {favorite.equipment?.name || favorite.equipmentName}
                      </p>

                      {favorite.equipment && (
                        <p className="mt-1 text-xs font-normal text-stone-500">
                          {favorite.equipment.category}
                        </p>
                      )}
                    </th>

                    <td className="px-6 py-5">
                      {favorite.equipment ? (
                        <>
                          <p className="font-semibold">
                            ${Number(favorite.equipment.rentalPrice).toFixed(2)}{" "}
                            USD
                          </p>

                          <p className="mt-1 text-xs text-stone-500">
                            {favorite.equipment.rentalType} · per unit
                          </p>
                        </>
                      ) : (
                        <span className="text-stone-500">—</span>
                      )}
                    </td>

                    <td className="px-6 py-5 text-stone-600">
                      {favorite.equipment
                        ? "Approved listing"
                        : "No longer available"}
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        {favorite.equipment && (
                          <Link
                            href={`/equipment/${favorite.equipmentId}`}
                            className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-bold text-sky-800 hover:bg-sky-100"
                          >
                            View details
                          </Link>
                        )}

                        <button
                          type="button"
                          onClick={() => handleRemove(favorite.equipmentId)}
                          disabled={removingId !== ""}
                          className="cursor-pointer rounded-lg bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 disabled:opacity-50"
                        >
                          {removingId === favorite.equipmentId
                            ? "Removing..."
                            : "Remove favorite"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default FavoritesList;
