"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Banknote,
  CalendarDays,
  ClipboardList,
} from "lucide-react";

const OwnerInvitation = () => {
  const reduceMotion = useReducedMotion();

  const benefits = [
    {
      title: "Set your rental price",
      description: "Choose a price that works for your equipment.",
      icon: Banknote,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Offer flexible rental periods",
      description: "List equipment for daily, weekly, or monthly rentals.",
      icon: CalendarDays,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Keep everything organized",
      description: "Manage your equipment and rentals from one dashboard.",
      icon: ClipboardList,
      color: "bg-violet-100 text-violet-700",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 lg:pb-24">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="grid items-center gap-10 rounded-4xl border border-amber-200 bg-amber-50 p-7 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-12"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
            For equipment owners
          </p>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Sitting idle?
            <br />
            <span className="text-amber-800">Put it to work.</span>
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-stone-600">
            Your equipment could be exactly what someone needs.
            Connect with customers, share the equipment you own,
            and turn unused time into rental opportunities.
          </p>

          <Link
            href="/register"
            className="group mt-7 inline-flex items-center gap-3 rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-stone-700"
          >
            Join EquipBridge

            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
            />
          </Link>

          <p className="mt-4 text-xs leading-6 text-stone-600">
            Create your account first. Owner access is granted by
            an administrator.
          </p>
        </div>

        <div className="space-y-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="group flex items-start gap-4 rounded-2xl border border-amber-100 bg-white p-5 transition-colors hover:border-amber-300"
              >
                <span
                  className={`flex size-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none ${benefit.color}`}
                >
                  <Icon size={24} strokeWidth={1.8} />
                </span>

                <div>
                  <h3 className="text-base font-bold">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default OwnerInvitation;