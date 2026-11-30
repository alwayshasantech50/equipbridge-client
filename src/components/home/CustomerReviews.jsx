"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const CustomerReviews = () => {
  const reduceMotion = useReducedMotion();

  const reviews = [
    {
      name: "Azizul Hakim",
      initials: "AH",
      equipment: "Event equipment",
      rating: 5,
      comment:
        "Renting a projector for our workshop was much more practical than buying one. The rental details helped us plan everything clearly.",
      color: "bg-violet-100 text-violet-700",
    },
    {
      name: "Mittu Mia",
      initials: "MM",
      equipment: "Construction equipment",
      rating: 4,
      comment:
        "I only needed the tools for a weekend repair. Comparing prices and choosing a short rental period made the project easier to manage.",
      color: "bg-orange-100 text-orange-700",
    },
    {
      name: "Fahim Faiaz",
      initials: "FF",
      equipment: "Photography equipment",
      rating: 5,
      comment:
        "The equipment description and rental terms helped me choose a camera for my project. Having the booking details together was useful.",
      color: "bg-sky-100 text-sky-700",
    },
    {
      name: "Shajed Sourav",
      initials: "SS",
      equipment: "Agriculture equipment",
      rating: 5,
      comment:
        "Hiring equipment for seasonal work makes sense for our small farm. Being able to choose the rental dates and quantity is especially helpful.",
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-20">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
            Customer reviews
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Different projects.
            <br />
            Shared possibilities.
          </h2>
        </div>

        <p className="max-w-xs text-sm leading-7 text-stone-500">
          Sample reviews illustrating rental experiences. Names and comments are
          fictional.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {reviews.map((review, index) => (
          <motion.article
            key={review.name}
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              delay: reduceMotion ? 0 : index * 0.08,
            }}
            whileHover={reduceMotion ? {} : { y: -5 }}
            className="flex h-full flex-col rounded-3xl border border-stone-200 bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <div
                role="img"
                aria-label={`${review.rating} out of 5 stars`}
                className="flex gap-1"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    aria-hidden="true"
                    className={
                      star <= review.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-stone-300"
                    }
                  />
                ))}
              </div>

              <Quote size={25} aria-hidden="true" className="text-amber-200" />
            </div>

            <blockquote className="mt-5 flex-1 text-sm leading-7 text-stone-600">
              <p>{review.comment}</p>
            </blockquote>

            <div className="mt-7 flex items-center gap-3 border-t border-stone-100 pt-5">
              <span
                aria-hidden="true"
                className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${review.color}`}
              >
                {review.initials}
              </span>

              <div>
                <h3 className="text-sm font-bold">{review.name}</h3>

                <p className="mt-1 text-xs text-stone-500">
                  {review.equipment}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;
