"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Boxes, LoaderCircle, Plus, RefreshCw } from "lucide-react";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { getAuthHeaders } from "@/lib/getAuthHeaders";
import { useDashboard } from "@/components/dashboard/DashboardShell";

const statusColors = {
  pending: "bg-amber-100 text-amber-900",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-rose-100 text-rose-800",
};

const MyEquipment = () => {
  const { user } = useDashboard();

  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    if (user.role !== "owner") {
      return;
    }

    let active = true;

    const loadEquipment = async () => {
      setLoading(true);
      setError("");

      try {
        const headers = await getAuthHeaders();

        if (!active) {
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/owner/equipment`,
          {
            headers,
            cache: "no-store",
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load your equipment.");
        }

        if (active) {
          setEquipment(data);
        }
      } catch (error) {
        if (active) {
          setError(error.message || "Unable to load your equipment.");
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
  }, [user.id, user.role, reload]);

  const handleDelete = async (item) => {
    if (deletingId) {
      return;
    }

    const confirmation = await Swal.fire({
      title: "Delete this equipment?",
      text: `“${item.name}” will be removed from your listings.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
      cancelButtonText: "Keep listing",
      confirmButtonColor: "#b91c1c",
      cancelButtonColor: "#343b35",
      reverseButtons: true,
    });

    if (!confirmation.isConfirmed) {
      return;
    }

    setDeletingId(item._id);

    try {
      const headers = await getAuthHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/owner/equipment/${item._id}`,
        {
          method: "DELETE",
          headers,
        },
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Unable to delete equipment.");
        return;
      }

      setEquipment((current) =>
        current.filter((equipment) => equipment._id !== item._id),
      );

      toast.success("Equipment deleted successfully!");
    } catch (error) {
      toast.error(error.message || "Unable to delete equipment.");
    } finally {
      setDeletingId("");
    }
  };

  if (user.role !== "owner") {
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
            My equipment
          </h1>

          <p className="mt-3 text-sm leading-7 text-stone-600">
            Your listings, rental prices, and approval status in one place.
          </p>
        </div>

        <Link
          href="/dashboard/add-equipment"
          className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300"
        >
          <Plus size={18} aria-hidden="true" />
          Add equipment
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
              <Boxes size={21} aria-hidden="true" />
            </span>

            <h2 className="font-bold">
              Your listings
              {!loading && !error && (
                <span className="ml-2 text-sm font-medium text-stone-500">
                  ({equipment.length})
                </span>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setReload((current) => current + 1)}
            disabled={loading || deletingId !== ""}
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
            Loading your equipment...
          </div>
        ) : error ? (
          <div role="alert" className="px-6 py-14 text-center">
            <h3 className="text-lg font-bold">Unable to load equipment</h3>

            <p className="mt-3 text-sm text-stone-600">{error}</p>

            <button
              type="button"
              onClick={() => setReload((current) => current + 1)}
              className="mt-5 cursor-pointer rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
            >
              Try again
            </button>
          </div>
        ) : equipment.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <Boxes
              size={42}
              aria-hidden="true"
              className="mx-auto text-amber-700"
            />

            <h3 className="mt-5 text-xl font-bold">
              Your first listing starts here
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-stone-600">
              Add equipment you would like to rent out. Submitted listings will
              appear here while awaiting approval.
            </p>

            <Link
              href="/dashboard/add-equipment"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
            >
              <Plus size={18} aria-hidden="true" />
              Add your first equipment
            </Link>
          </div>
        ) : (
          <div
            role="region"
            aria-label="Your equipment listings"
            tabIndex={0}
            className="overflow-x-auto"
          >
            <table className="w-full min-w-[960px] text-left text-sm">
              <caption className="sr-only">
                Equipment belonging to your owner account
              </caption>

              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Equipment
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Category
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Rental price
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Quantity
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-stone-100">
                {equipment.map((item) => (
                  <tr
                    key={item._id}
                    className="transition-colors hover:bg-amber-50/50"
                  >
                    <th
                      scope="row"
                      className="max-w-72 px-6 py-5 font-semibold"
                    >
                      <p className="break-words">{item.name}</p>

                      <p className="mt-1 text-xs font-normal text-stone-500">
                        {item.brand} · {item.model}
                      </p>
                    </th>

                    <td className="px-6 py-5 text-stone-600">
                      {item.category}
                    </td>

                    <td className="px-6 py-5">
                      <p className="font-semibold">
                        {new Intl.NumberFormat("en-US", {
                          style: "currency",
                          currency: "USD",
                        }).format(item.rentalPrice)}
                      </p>

                      <p className="mt-1 text-xs text-stone-500">
                        {item.rentalType} · per unit
                      </p>
                    </td>

                    <td className="px-6 py-5 font-medium">
                      {item.availableQuantity}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                          statusColors[item.status] ||
                          "bg-stone-100 text-stone-700"
                        }`}
                      >
                        {item.status || "Unknown"}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/dashboard/my-equipment/${item._id}/edit`}
                          className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-800 transition-colors hover:bg-sky-100"
                        >
                          Update
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          disabled={deletingId !== ""}
                          className="cursor-pointer rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingId === item._id ? "Deleting..." : "Delete"}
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

      <p className="mt-5 text-xs leading-6 text-stone-500">
        Pending listings need admin approval before appearing in the public
        marketplace. Quantity shows your listed inventory; date-specific
        availability will be checked during booking.
      </p>
    </section>
  );
};

export default MyEquipment;
