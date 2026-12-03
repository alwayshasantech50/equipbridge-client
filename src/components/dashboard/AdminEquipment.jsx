"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Check,
  ClipboardCheck,
  LoaderCircle,
  RefreshCw,
  X,
} from "lucide-react";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { getAuthHeaders } from "@/lib/getAuthHeaders";
import { useDashboard } from "@/components/dashboard/DashboardShell";

const statusColors = {
  pending: "bg-amber-100 text-amber-900",
  approved: "bg-emerald-100 text-emerald-800",
  rejected: "bg-rose-100 text-rose-800",
};

const AdminEquipment = () => {
  const { user } = useDashboard();

  const [equipment, setEquipment] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedEquipment, setSelectedEquipment] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState("");
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (user.role !== "admin") {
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
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/equipment?status=${statusFilter}`,
          {
            headers,
            cache: "no-store",
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load equipment.");
        }

        if (active) {
          setEquipment(data);
        }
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
  }, [user.id, user.role, statusFilter, reload]);

  const handleReview = (item) => {
    setSelectedEquipment(item);
    window.scrollTo({ top: 0 });
  };

  const handleStatusChange = async (status) => {
    if (!selectedEquipment || saving) {
      return;
    }

    const approving = status === "approved";

    const confirmation = await Swal.fire({
      title: approving ? "Approve this equipment?" : "Reject this equipment?",
      text: selectedEquipment.name,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: approving ? "Yes, approve" : "Yes, reject",
      cancelButtonText: "Cancel",
      confirmButtonColor: approving ? "#047857" : "#b91c1c",
      cancelButtonColor: "#343b35",
      reverseButtons: true,
    });

    if (!confirmation.isConfirmed) {
      return;
    }

    setSaving(status);

    try {
      const headers = await getAuthHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/equipment/${selectedEquipment._id}/status`,
        {
          method: "PATCH",

          headers: {
            ...headers,
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            status,
            updatedAt: selectedEquipment.updatedAt,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Unable to save your decision.");

        if (response.status === 409) {
          setSelectedEquipment(null);
          setReload((current) => current + 1);
        }

        return;
      }

      toast.success(data.message);

      setSelectedEquipment(null);
      setReload((current) => current + 1);
    } catch (error) {
      toast.error(error.message || "Unable to save your decision.");
    } finally {
      setSaving("");
    }
  };

  const handleDelete = async (item) => {
    if (saving) {
      return;
    }

    const confirmation = await Swal.fire({
      title: "Delete this equipment?",
      text: `“${item.name}” will be removed from the platform.`,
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

    setSaving("deleting");

    try {
      const headers = await getAuthHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/equipment/${item._id}`,
        {
          method: "DELETE",

          headers: {
            ...headers,
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            updatedAt: item.updatedAt,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Unable to delete equipment.");

        if (response.status === 409) {
          setSelectedEquipment(null);
          setReload((current) => current + 1);
        }

        return;
      }

      toast.success("Equipment deleted successfully!");

      setSelectedEquipment(null);
      setReload((current) => current + 1);
    } catch (error) {
      toast.error(error.message || "Unable to delete equipment.");
    } finally {
      setSaving("");
    }
  };

  if (user.role !== "admin") {
    return (
      <section className="rounded-3xl border border-stone-200 bg-white p-8">
        <h1 className="text-2xl font-bold">Admin access required</h1>

        <p className="mt-4 leading-7 text-stone-600">
          Only administrators can review equipment listings.
        </p>
      </section>
    );
  }

  return (
    <section>
      <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Admin workspace
      </p>

      <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
        Equipment review
      </h1>

      <p className="mt-4 max-w-2xl leading-7 text-stone-600">
        Review equipment details and decide which listings can appear in the
        marketplace.
      </p>

      {selectedEquipment && (
        <article className="mt-8 rounded-3xl border border-amber-200 bg-white p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                Reviewing listing
              </p>

              <h2 className="mt-3 break-words text-2xl font-bold">
                {selectedEquipment.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setSelectedEquipment(null)}
              disabled={saving !== ""}
              aria-label="Close equipment review"
              className="cursor-pointer rounded-xl bg-stone-100 p-2 hover:bg-stone-200 disabled:opacity-50"
            >
              <X size={21} />
            </button>
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <Image
              src={selectedEquipment.image}
              alt={selectedEquipment.name}
              width={1000}
              height={700}
              unoptimized
              referrerPolicy="no-referrer"
              className="h-72 w-full rounded-2xl bg-stone-100 object-contain"
            />

            <dl className="grid grid-cols-2 gap-5">
              {[
                ["Category", selectedEquipment.category],
                ["Location", selectedEquipment.location],
                ["Brand", selectedEquipment.brand],
                ["Model", selectedEquipment.model],
                ["Condition", selectedEquipment.condition],
                ["Quantity", selectedEquipment.availableQuantity],
                [
                  "Rental price",
                  `$${Number(selectedEquipment.rentalPrice).toFixed(
                    2,
                  )} USD / ${selectedEquipment.rentalType}`,
                ],
                ["Status", selectedEquipment.status],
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
          </div>

          <div className="mt-7 space-y-6">
            <div>
              <h3 className="font-bold">Description</h3>

              <p className="mt-3 whitespace-pre-line break-words text-sm leading-7 text-stone-600">
                {selectedEquipment.description}
              </p>
            </div>

            <div>
              <h3 className="font-bold">Rental terms and conditions</h3>

              <p className="mt-3 whitespace-pre-line break-words text-sm leading-7 text-stone-600">
                {selectedEquipment.terms}
              </p>
            </div>

            <div className="rounded-2xl bg-stone-100 p-5">
              <h3 className="text-sm font-bold">Listing owner</h3>

              <p className="mt-2 break-words text-sm text-stone-600">
                {selectedEquipment.ownerName}
              </p>

              <p className="mt-1 break-words text-sm text-stone-600">
                {selectedEquipment.ownerEmail}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3 border-t border-stone-200 pt-6">
            <button
              type="button"
              onClick={() => handleStatusChange("approved")}
              disabled={
                saving !== "" || selectedEquipment.status === "approved"
              }
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Check size={18} aria-hidden="true" />

              {saving === "approved" ? "Approving..." : "Approve"}
            </button>

            <button
              type="button"
              onClick={() => handleStatusChange("rejected")}
              disabled={
                saving !== "" || selectedEquipment.status === "rejected"
              }
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-rose-700 px-5 py-3 text-sm font-bold text-white hover:bg-rose-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X size={18} aria-hidden="true" />

              {saving === "rejected" ? "Rejecting..." : "Reject"}
            </button>
          </div>
        </article>
      )}

      <div className="mt-8 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-stone-200 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <ClipboardCheck size={21} aria-hidden="true" />
            </span>

            <h2 className="font-bold">All equipment</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="admin-status" className="sr-only">
              Filter equipment by status
            </label>

            <select
              id="admin-status"
              value={statusFilter}
              disabled={saving !== ""}
              onChange={(event) => {
                setSelectedEquipment(null);
                setStatusFilter(event.target.value);
              }}
              className="select rounded-xl border-stone-300 bg-white"
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>

            <button
              type="button"
              disabled={loading || saving !== ""}
              onClick={() => {
                setSelectedEquipment(null);
                setReload((current) => current + 1);
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-200 px-3 py-2.5 text-sm font-semibold hover:bg-stone-100 disabled:opacity-50"
            >
              <RefreshCw size={16} aria-hidden="true" />
              Refresh
            </button>
          </div>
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
            Loading equipment...
          </div>
        ) : error ? (
          <div role="alert" className="px-6 py-14 text-center">
            <p className="text-sm text-stone-600">{error}</p>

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
            <ClipboardCheck
              size={40}
              aria-hidden="true"
              className="mx-auto text-amber-700"
            />

            <h3 className="mt-5 text-xl font-bold">No matching listings</h3>

            <p className="mt-3 text-sm text-stone-600">
              Try another status filter or check again after an Owner submits
              equipment.
            </p>
          </div>
        ) : (
          <div
            role="region"
            aria-label="Admin equipment listings"
            tabIndex={0}
            className="overflow-x-auto"
          >
            <table className="w-full min-w-[1200px] text-left text-sm">
              <caption className="sr-only">
                Equipment listings submitted by all owners
              </caption>

              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Equipment
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Owner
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
                    <th scope="row" className="max-w-72 px-6 py-5">
                      <p className="break-words font-semibold">{item.name}</p>

                      <p className="mt-1 text-xs font-normal text-stone-500">
                        {item.category}
                      </p>
                    </th>

                    <td className="px-6 py-5">
                      <p className="font-medium">{item.ownerName}</p>

                      <p className="mt-1 text-xs text-stone-500">
                        {item.ownerEmail}
                      </p>
                    </td>

                    <td className="px-6 py-5">
                      <p className="font-semibold">
                        ${Number(item.rentalPrice).toFixed(2)} USD
                      </p>

                      <p className="mt-1 text-xs text-stone-500">
                        {item.rentalType} · per unit
                      </p>
                    </td>

                    <td className="px-6 py-5">{item.availableQuantity}</td>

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
                        <button
                          type="button"
                          onClick={() => handleReview(item)}
                          disabled={saving !== ""}
                          className="cursor-pointer rounded-lg bg-violet-50 px-3 py-2 text-xs font-bold text-violet-800 hover:bg-violet-100 disabled:opacity-50"
                        >
                          Review
                        </button>

                        <Link
                          href={`/dashboard/equipment/${item._id}/edit`}
                          className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-bold text-sky-800 hover:bg-sky-100"
                        >
                          Update
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          disabled={saving !== ""}
                          className="cursor-pointer rounded-lg bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 disabled:opacity-50"
                        >
                          Delete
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

export default AdminEquipment;
