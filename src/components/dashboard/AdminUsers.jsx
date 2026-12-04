"use client";

import { useEffect, useState } from "react";
import { LoaderCircle, RefreshCw, Save, UsersRound } from "lucide-react";
import toast from "react-hot-toast";
import { getAuthHeaders } from "@/lib/getAuthHeaders";
import { useDashboard } from "@/components/dashboard/DashboardShell";

const roleColors = {
  customer: "bg-emerald-100 text-emerald-800",
  owner: "bg-sky-100 text-sky-800",
  admin: "bg-violet-100 text-violet-800",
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

const AdminUsers = () => {
  const { user } = useDashboard();

  const userId = user?.id;
  const role = user?.role;

  const [users, setUsers] = useState([]);
  const [selectedRoles, setSelectedRoles] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    if (role !== "admin") {
      return;
    }

    let active = true;
    const controller = new AbortController();

    const loadUsers = async () => {
      setLoading(true);
      setError("");

      try {
        const headers = await getAuthHeaders();

        if (!active) {
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/users`,
          {
            headers,
            cache: "no-store",
            signal: controller.signal,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load users.");
        }

        if (active) {
          setUsers(data);
          setSelectedRoles({});
        }
      } catch (error) {
        if (active) {
          setError(error.message || "Unable to load users.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadUsers();

    return () => {
      active = false;
      controller.abort();
    };
  }, [userId, role, reload]);

  const handleRoleChange = async (account) => {
    const nextRole = selectedRoles[account._id] || account.role;

    if (updatingId || account._id === userId || nextRole === account.role) {
      return;
    }

    setUpdatingId(account._id);

    try {
      const headers = await getAuthHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/users/${account._id}/role`,
        {
          method: "PATCH",

          headers: {
            ...headers,
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            role: nextRole,
            previousRole: account.role,
          }),

          signal: AbortSignal.timeout(15000),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update this role.");
      }

      setUsers((current) =>
        current.map((item) =>
          item._id === account._id ? { ...item, role: nextRole } : item,
        ),
      );

      setSelectedRoles((current) => {
        const updated = { ...current };

        delete updated[account._id];

        return updated;
      });

      toast.success(data.message);
    } catch (error) {
      toast.error(error.message || "Unable to update this role.");

      // Reload after a conflict or uncertain response.
      setReload((current) => current + 1);
    } finally {
      setUpdatingId("");
    }
  };

  if (role !== "admin") {
    return (
      <section className="rounded-3xl border border-stone-200 bg-white p-8">
        <h1 className="text-2xl font-bold">Admin access required</h1>

        <p className="mt-4 leading-7 text-stone-600">
          Only administrators can manage platform users.
        </p>
      </section>
    );
  }

  return (
    <section>
      <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Admin workspace
      </p>

      <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">All users</h1>

      <p className="mt-3 text-sm leading-7 text-stone-600">
        View registered accounts and manage access to Customer, Owner, and Admin
        features.
      </p>

      <div className="mt-8 overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
              <UsersRound size={21} aria-hidden="true" />
            </span>

            <h2 className="font-bold">
              Registered users
              {!loading && !error && (
                <span className="ml-2 text-sm font-medium text-stone-500">
                  ({users.length})
                </span>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setReload((current) => current + 1)}
            disabled={loading || Boolean(updatingId)}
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
            Loading registered users...
          </div>
        ) : error ? (
          <div role="alert" className="px-6 py-14 text-center">
            <h3 className="text-lg font-bold">Unable to load users</h3>

            <p className="mt-3 text-sm text-stone-600">{error}</p>

            <button
              type="button"
              onClick={() => setReload((current) => current + 1)}
              className="mt-5 cursor-pointer rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
            >
              Try again
            </button>
          </div>
        ) : users.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <UsersRound
              size={42}
              aria-hidden="true"
              className="mx-auto text-amber-700"
            />

            <h3 className="mt-5 text-xl font-bold">No users found</h3>

            <p className="mt-3 text-sm text-stone-600">
              Registered accounts will appear here.
            </p>
          </div>
        ) : (
          <div
            role="region"
            aria-label="Registered platform users"
            tabIndex={0}
            className="overflow-x-auto"
          >
            <table className="w-full min-w-[1000px] text-left text-sm">
              <caption className="sr-only">
                Registered users and their platform roles
              </caption>

              <thead className="bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Name
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Email
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Current role
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Registration date
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Change role
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-stone-100">
                {users.map((account) => {
                  const ownAccount = account._id === userId;

                  const selectedRole =
                    selectedRoles[account._id] || account.role;

                  const changed = selectedRole !== account.role;
                  const updating = updatingId === account._id;

                  return (
                    <tr
                      key={account._id}
                      className="transition-colors hover:bg-amber-50/50"
                    >
                      <th
                        scope="row"
                        className="min-w-44 max-w-64 px-6 py-5 font-semibold"
                      >
                        <p className="break-words">{account.name}</p>

                        {ownAccount && (
                          <p className="mt-1 text-xs font-medium text-amber-800">
                            Your account
                          </p>
                        )}
                      </th>

                      <td className="max-w-72 break-all px-6 py-5 text-stone-600">
                        {account.email}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                            roleColors[account.role] ||
                            "bg-stone-100 text-stone-700"
                          }`}
                        >
                          {account.role || "Unknown"}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 text-stone-600">
                        {formatDate(account.createdAt)}
                      </td>

                      <td className="px-6 py-5">
                        <label
                          htmlFor={`role-${account._id}`}
                          className="sr-only"
                        >
                          Role for {account.name}
                        </label>

                        <select
                          id={`role-${account._id}`}
                          value={selectedRole}
                          disabled={ownAccount || Boolean(updatingId)}
                          onChange={(event) =>
                            setSelectedRoles((current) => ({
                              ...current,
                              [account._id]: event.target.value,
                            }))
                          }
                          className="select min-w-36 rounded-xl border-stone-300 bg-white disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <option value="customer">Customer</option>
                          <option value="owner">Owner</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>

                      <td className="px-6 py-5">
                        <button
                          type="button"
                          disabled={
                            ownAccount || !changed || Boolean(updatingId)
                          }
                          onClick={() => handleRoleChange(account)}
                          className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {updating ? (
                            <LoaderCircle
                              size={16}
                              aria-hidden="true"
                              className="animate-spin motion-reduce:animate-none"
                            />
                          ) : (
                            <Save size={16} aria-hidden="true" />
                          )}

                          {updating ? "Saving..." : "Save Role"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-5 text-xs leading-6 text-stone-500">
        Select a different role, then click Save Role to apply it. Your own role
        is locked. Registration dates are displayed in UTC.
      </p>
    </section>
  );
};

export default AdminUsers;
