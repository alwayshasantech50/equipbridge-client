"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ImageOff, LoaderCircle, MapPin } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const EquipmentCard = ({ equipment }) => {
  const reduceMotion = useReducedMotion();
  const [failedImage, setFailedImage] = useState("");

  const { data: session, isPending, error, refetch } = authClient.useSession();

  const available = equipment.availableQuantity > 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className="flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white"
    >
      <div className="group relative aspect-[4/3] overflow-hidden bg-stone-100">
        {equipment.image && failedImage !== equipment.image ? (
          <Image
            src={equipment.image}
            alt={equipment.name}
            fill
            unoptimized
            referrerPolicy="no-referrer"
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            onError={() => setFailedImage(equipment.image)}
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ImageOff
              size={38}
              aria-label="Equipment image unavailable"
              className="text-stone-400"
            />
          </div>
        )}

        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold ${
            available
              ? "bg-emerald-100 text-emerald-900"
              : "bg-stone-200 text-stone-700"
          }`}
        >
          {available ? "Available" : "Unavailable"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold text-amber-800">
          {equipment.category}
        </p>

        <h2 className="mt-3 line-clamp-2 min-h-14 text-xl font-bold leading-7">
          {equipment.name}
        </h2>

        <p className="mt-3 flex items-start gap-2 text-sm text-stone-600">
          <MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
          {equipment.location}
        </p>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-extrabold">
              ${Number(equipment.rentalPrice).toFixed(2)}
            </p>

            <p className="mt-1 text-xs text-stone-500">
              USD · {equipment.rentalType} · per unit
            </p>
          </div>

          <p className="text-xs text-stone-500">
            {equipment.availableQuantity} units listed
          </p>
        </div>

        <div className="mt-auto pt-6">
          {isPending ? (
            <button
              type="button"
              disabled
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-stone-100 text-sm text-stone-600"
            >
              <LoaderCircle
                size={17}
                aria-hidden="true"
                className="animate-spin motion-reduce:animate-none"
              />
              Checking account...
            </button>
          ) : error ? (
            <button
              type="button"
              onClick={() => refetch()}
              className="min-h-12 w-full cursor-pointer rounded-xl border border-stone-300 px-4 text-sm font-semibold hover:bg-stone-100"
            >
              Retry account check
            </button>
          ) : (
            <Link
              href={session ? `/equipment/${equipment._id}` : "/login"}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300"
            >
              View details
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default EquipmentCard;
