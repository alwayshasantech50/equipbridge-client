"use client";

import { useEffect, useState } from "react";
import { Heart, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getAuthHeaders } from "@/lib/getAuthHeaders";

const FavoriteButton = ({ equipmentId }) => {
  const { data: session, isPending } = authClient.useSession();

  const userId = session?.user.id;
  const role = session?.user.role;

  const [isFavorite, setIsFavorite] = useState(false);
  const [checking, setChecking] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (isPending || !userId || role !== "customer") {
      return;
    }

    let active = true;

    const checkFavorite = async () => {
      setChecking(true);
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
          throw new Error(data.message || "Unable to check favorites.");
        }

        if (active) {
          setIsFavorite(
            data.some((favorite) => favorite.equipmentId === equipmentId),
          );
        }
      } catch {
        if (active) {
          setError("Unable to check favorites.");
        }
      } finally {
        if (active) {
          setChecking(false);
        }
      }
    };

    checkFavorite();

    return () => {
      active = false;
    };
  }, [equipmentId, userId, role, isPending, reload]);

  const handleToggleFavorite = async () => {
    if (checking || saving) {
      return;
    }

    setSaving(true);

    try {
      const headers = await getAuthHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/favorites/${equipmentId}`,
        {
          method: isFavorite ? "DELETE" : "POST",
          headers,
        },
      );

      const data = await response.json();

      if (response.status === 409) {
        setIsFavorite(true);
        toast(data.message);
        return;
      }

      if (!response.ok) {
        toast.error(data.message || "Unable to update favorites.");
        return;
      }

      setIsFavorite(!isFavorite);
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message || "Unable to update favorites.");
    } finally {
      setSaving(false);
    }
  };

  if (!session || role !== "customer") {
    return null;
  }

  if (error) {
    return (
      <button
        type="button"
        onClick={() => setReload((current) => current + 1)}
        className="cursor-pointer rounded-xl border border-stone-300 px-5 py-3 text-sm font-semibold hover:bg-stone-100"
      >
        Retry favorites check
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggleFavorite}
      disabled={checking || saving}
      aria-pressed={isFavorite}
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
        isFavorite
          ? "border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100"
          : "border-stone-300 bg-white text-stone-800 hover:bg-stone-100"
      }`}
    >
      {checking || saving ? (
        <LoaderCircle
          size={18}
          aria-hidden="true"
          className="animate-spin motion-reduce:animate-none"
        />
      ) : (
        <Heart
          size={18}
          aria-hidden="true"
          fill={isFavorite ? "currentColor" : "none"}
        />
      )}

      {checking
        ? "Checking favorites..."
        : saving
          ? "Saving..."
          : isFavorite
            ? "Remove favorite"
            : "Add to favorites"}
    </button>
  );
};

export default FavoriteButton;
