"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import AddEquipmentForm from "@/components/dashboard/AddEquipmentForm";
import { useDashboard } from "@/components/dashboard/DashboardShell";
import { getAuthHeaders } from "@/lib/getAuthHeaders";

const AdminEditEquipmentPage = () => {
    const { id } = useParams();
    const { user } = useDashboard();

    const [equipment, setEquipment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (user.role !== "admin") {
            return;
        }

        let active = true;

        const loadEquipment = async () => {
            try {
                const headers = await getAuthHeaders();

                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/equipment/${id}`,
                    {
                        headers,
                        cache: "no-store",
                    }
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
    }, [id, user.id, user.role]);

    if (user.role !== "admin") {
        return (
            <section className="rounded-3xl border border-stone-200 bg-white p-8">
                <h1 className="text-2xl font-bold">Admin access required</h1>

                <p className="mt-4 text-stone-600">
                    Only administrators can use this editing page.
                </p>
            </section>
        );
    }

    if (loading) {
        return (
            <div
                role="status"
                className="flex items-center justify-center gap-3 py-16"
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

    if (error) {
        return (
            <section className="rounded-3xl border border-stone-200 bg-white p-8">
                <h1 className="text-2xl font-bold">
                    Unable to edit equipment
                </h1>

                <p className="mt-4 text-stone-600">{error}</p>

                <Link
                    href="/dashboard/equipment"
                    className="mt-6 inline-block font-semibold text-amber-800"
                >
                    Back to All Equipment
                </Link>
            </section>
        );
    }

    return (
        <AddEquipmentForm
            key={equipment._id}
            initialEquipment={equipment}
        />
    );
};

export default AdminEditEquipmentPage;