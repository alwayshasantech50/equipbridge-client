"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Boxes,
  CalendarDays,
  CheckCheck,
  Clock3,
  DollarSign,
  LoaderCircle,
  RefreshCw,
  Store,
  UsersRound,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getAuthHeaders } from "@/lib/getAuthHeaders";
import { useDashboard } from "@/components/dashboard/DashboardShell";

const roleColors = {
  customer: "#0ea5e9",
  owner: "#8b5cf6",
  admin: "#f97316",
};

const equipmentColors = {
  approved: "#10b981",
  pending: "#f59e0b",
  rejected: "#f43f5e",
};

const formatMoney = (value) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value) || 0);
};

const DistributionChart = ({
  title,
  description,
  data,
  colors,
  totalLabel,
  reduceMotion,
}) => {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  const chartData = data
    .filter((item) => item.count > 0)
    .map((item) => ({
      ...item,
      fill: colors[item.role || item.status],
    }));

  return (
    <section className="min-w-0 rounded-3xl border border-stone-200 bg-white p-5 sm:p-6">
      <h3 className="text-lg font-bold">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-stone-500">{description}</p>

      {chartData.length > 0 ? (
        <div className="relative mt-5 h-64 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <PieChart accessibilityLayer>
              <Pie
                data={chartData}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={92}
                paddingAngle={3}
                stroke="#ffffff"
                strokeWidth={3}
                isAnimationActive={!reduceMotion}
                animationDuration={700}
              />

              <Tooltip
                formatter={(value, name) => [
                  Number(value).toLocaleString("en-US"),
                  name,
                ]}
                contentStyle={{
                  borderRadius: 14,
                  border: "1px solid #e7e5e4",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-3xl font-extrabold">{total}</p>

            <p className="mt-1 text-xs text-stone-500">{totalLabel}</p>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex h-64 items-center justify-center rounded-2xl bg-stone-50 text-sm text-stone-500">
          No data to display yet.
        </div>
      )}

      <ul className="mt-4 space-y-3">
        {data.map((item) => {
          const key = item.role || item.status;

          return (
            <li
              key={key}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <span className="flex items-center gap-2 text-stone-600">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full"
                  style={{
                    backgroundColor: colors[key],
                  }}
                />

                {item.name}
              </span>

              <span className="font-bold">{item.count}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

const AdminAnalytics = () => {
  const { user } = useDashboard();
  const reduceMotion = useReducedMotion();

  const userId = user?.id;
  const role = user?.role;

  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (role !== "admin") {
      return;
    }

    let active = true;
    const controller = new AbortController();

    const loadAnalytics = async () => {
      setLoading(true);
      setError("");

      try {
        const headers = await getAuthHeaders();

        if (!active) {
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/analytics`,
          {
            headers,
            cache: "no-store",
            signal: controller.signal,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load platform analytics.");
        }

        if (active) {
          setAnalytics(data);
        }
      } catch (error) {
        if (active) {
          setError(error.message || "Unable to load platform analytics.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadAnalytics();

    return () => {
      active = false;
      controller.abort();
    };
  }, [userId, role, reload]);

  if (role !== "admin") {
    return null;
  }

  if (loading) {
    return (
      <section
        role="status"
        className="mt-8 flex items-center justify-center gap-3 rounded-3xl border border-stone-200 bg-white px-6 py-16 text-sm text-stone-600"
      >
        <LoaderCircle
          size={23}
          aria-hidden="true"
          className="animate-spin text-amber-700 motion-reduce:animate-none"
        />
        Loading platform analytics...
      </section>
    );
  }

  if (error) {
    return (
      <section
        role="alert"
        className="mt-8 rounded-3xl border border-stone-200 bg-white p-8 text-center"
      >
        <h2 className="text-xl font-bold">Unable to load platform analytics</h2>

        <p className="mt-3 text-sm leading-7 text-stone-600">{error}</p>

        <button
          type="button"
          onClick={() => setReload((current) => current + 1)}
          className="mt-5 cursor-pointer rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300"
        >
          Try again
        </button>
      </section>
    );
  }

  if (!analytics) {
    return null;
  }

  const { summary, usersByRole, equipmentByStatus, monthlyPayments } =
    analytics;

  const cards = [
    {
      label: "Registered users",
      value: summary.totalUsers,
      icon: UsersRound,
      colors: "bg-sky-100 text-sky-700",
    },
    {
      label: "Equipment owners",
      value: summary.totalOwners,
      icon: Store,
      colors: "bg-violet-100 text-violet-700",
    },
    {
      label: "Equipment listings",
      value: summary.totalListings,
      icon: Boxes,
      colors: "bg-orange-100 text-orange-700",
    },
    {
      label: "Pending approval",
      value: summary.pendingListings,
      icon: Clock3,
      colors: "bg-amber-100 text-amber-700",
    },
    {
      label: "Paid bookings",
      value: summary.totalPaidBookings,
      icon: CalendarDays,
      colors: "bg-indigo-100 text-indigo-700",
    },
    {
      label: "Active rentals",
      value: summary.activeRentals,
      icon: Activity,
      colors: "bg-rose-100 text-rose-700",
    },
    {
      label: "Completed rentals",
      value: summary.completedRentals,
      icon: CheckCheck,
      colors: "bg-teal-100 text-teal-700",
    },
    {
      label: "Paid rental value",
      value: formatMoney(summary.paidRentalValue),
      icon: DollarSign,
      colors: "bg-emerald-100 text-emerald-700",
    },
  ];

  const hasPayments = monthlyPayments.some((month) => month.paidBookings > 0);

  return (
    <section className="mt-8" aria-label="Platform analytics">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Platform at a glance</h2>

          <p className="mt-2 text-sm leading-6 text-stone-600">
            Users, listings, rentals, and verified payments across EquipBridge.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setReload((current) => current + 1)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-stone-100"
        >
          <RefreshCw size={16} aria-hidden="true" />
          Refresh
        </button>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.label}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: index * 0.04,
              }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="min-w-0 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <span
                className={`inline-flex size-12 items-center justify-center rounded-2xl ${card.colors}`}
              >
                <Icon size={24} aria-hidden="true" />
              </span>

              <p className="mt-5 text-sm font-medium text-stone-500">
                {card.label}
              </p>

              <p className="mt-2 break-words text-3xl font-extrabold tracking-tight">
                {card.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      <section className="mt-6 min-w-0 rounded-3xl border border-stone-200 bg-white p-5 sm:p-6">
        <h3 className="text-lg font-bold">Monthly platform payments</h3>

        <p className="mt-2 text-sm leading-6 text-stone-500">
          Collected rental value over the latest six calendar months.
        </p>

        {hasPayments ? (
          <div className="mt-6 h-80 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart
                data={monthlyPayments}
                margin={{
                  top: 10,
                  right: 10,
                  bottom: 5,
                  left: 0,
                }}
                accessibilityLayer
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e7e5e4"
                />

                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#78716c", fontSize: 12 }}
                  tickMargin={12}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={65}
                  tick={{ fill: "#78716c", fontSize: 12 }}
                  tickFormatter={(value) =>
                    "$" +
                    new Intl.NumberFormat("en-US", {
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }).format(value)
                  }
                />

                <Tooltip
                  cursor={{ fill: "#fffbeb" }}
                  formatter={(value) => [
                    formatMoney(value),
                    "Paid rental value",
                  ]}
                  contentStyle={{
                    borderRadius: 14,
                    border: "1px solid #e7e5e4",
                  }}
                />

                <Bar
                  dataKey="paidAmount"
                  name="Paid rental value"
                  fill="#f59e0b"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={52}
                  isAnimationActive={!reduceMotion}
                  animationDuration={700}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="mt-6 flex h-80 flex-col items-center justify-center rounded-2xl bg-stone-50 px-6 text-center">
            <DollarSign
              size={38}
              aria-hidden="true"
              className="text-amber-700"
            />

            <p className="mt-4 font-semibold">No payments in this period</p>

            <p className="mt-2 max-w-md text-sm leading-6 text-stone-500">
              Verified rental payments will appear here as customers complete
              checkout.
            </p>
          </div>
        )}
      </section>

      <div className="mt-6 grid min-w-0 gap-6 lg:grid-cols-2">
        <DistributionChart
          title="Users by role"
          description="The current distribution of platform accounts."
          data={usersByRole}
          colors={roleColors}
          totalLabel="Registered users"
          reduceMotion={reduceMotion}
        />

        <DistributionChart
          title="Equipment approval"
          description="All equipment listings grouped by review status."
          data={equipmentByStatus}
          colors={equipmentColors}
          totalLabel="Equipment listings"
          reduceMotion={reduceMotion}
        />
      </div>

      <p className="mt-4 text-xs leading-6 text-stone-500">
        Payment totals are in USD and grouped by UTC month. Paid rental value
        represents gross collected payments, not platform profit or bank
        payouts.
      </p>
    </section>
  );
};

export default AdminAnalytics;
