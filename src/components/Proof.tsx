import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
// @ts-expect-error - JS data module
import { projects } from "../data/projects";

type App = {
  slug: string;
  title: string;
  installs?: string;
  image?: string;
  backgroundColor?: string;
};

const top = (projects as App[]).filter((p) => p.installs === "1M+");

/** The strongest fact on the site, right under the intro: five apps, a million installs each. */
export default function Proof() {
  return (
    <section aria-labelledby="proof-title" className="px-5 pb-8 pt-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl"
      >
        <h2 id="proof-title" className="font-display text-3xl font-semibold sm:text-4xl">
          Five of these apps have over a million installs each
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          I am one of the developers on each of them. Install numbers are the public Google Play
          figures, checked on 1 January 2027.
        </p>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {top.map((p) => (
            <li key={p.slug} className="last:col-span-2 sm:last:col-span-1">
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="gradient-border flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1"
              >
                <span
                  className="flex h-24 items-center justify-center p-5"
                  style={{ backgroundColor: p.backgroundColor }}
                >
                  <img src={p.image} alt="" className="max-h-full max-w-full object-contain" />
                </span>
                <span className="flex items-baseline justify-between gap-2 px-4 py-3">
                  <span className="truncate text-sm">{p.title}</span>
                  <span className="font-display text-lg font-bold">{p.installs}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
