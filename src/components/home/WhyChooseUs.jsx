"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CreditCard,
  Wallet,
} from "lucide-react";

const WhyChooseUs = () => {
  const reduceMotion = useReducedMotion();

  const benefits = [
    {
      title: "Spend on the project",
      description:
        "Compare rental prices and get the equipment you need without the cost of buying it.",
      icon: Wallet,
      color: "bg-emerald-400/15 text-emerald-300",
    },
    {
      title: "Rent on your schedule",
      description:
        "Choose daily, weekly, or monthly rentals to match your plans and your budget.",
      icon: CalendarDays,
      color: "bg-sky-400/15 text-sky-300",
    },
    {
      title: "Know what you’re renting",
      description:
        "Explore approved listings with equipment details, owner information, and clear rental terms.",
      icon: BadgeCheck,
      color: "bg-violet-400/15 text-violet-300",
    },
    {
      title: "Pay with confidence",
      description:
        "Complete your payment through Stripe Checkout and keep your booking and transaction details together.",
      icon: CreditCard,
      color: "bg-amber-400/15 text-amber-300",
    },
  ];

  return (
    <section
      id="why-choose-us"
      className="mx-auto max-w-7xl scroll-mt-28 px-5 py-10 sm:px-8 lg:py-16"
    >
      <div className="rounded-4xl bg-[#20231f] px-6 py-10 text-white sm:px-10 lg:px-12 lg:py-14">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:self-center"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
              Why choose EquipBridge
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              More doing.
              <br />
              <span className="text-amber-300">Less owning.</span>
            </h2>

            <p className="mt-6 max-w-md leading-8 text-stone-300">
              Some equipment belongs in your plans, not permanently in your
              storage. EquipBridge connects you with owners so you can rent what
              you need and focus on what comes next.
            </p>

            <Link
              href="/all-equipment"
              className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300"
            >
              Find your equipment
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
              />
            </Link>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                  whileHover={reduceMotion ? {} : { y: -5 }}
                  className="group rounded-2xl border border-white/15 p-5 transition-colors hover:border-white/30 hover:bg-white/5"
                >
                  <span
                    className={`flex size-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none ${benefit.color}`}
                  >
                    <Icon size={24} strokeWidth={1.8} />
                  </span>

                  <h3 className="mt-5 text-base font-bold">{benefit.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-stone-300">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
