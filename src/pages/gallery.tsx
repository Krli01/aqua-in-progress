import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { Layout } from "@/components/layout";
import { SEOHead } from "@/components/common";
import { APP_SERVICES } from "@/config/constants";

// ============================================================
// HOW TO ADD IMAGES — read this before editing PROJECTS
// ============================================================
//
// OPTION A — Single finished image:
//   1. Copy your photo to: src/assets/images/
//   2. Import it at the top of this file:
//        import myPhoto from "@/assets/images/my-photo.jpg";
//   3. Set  image: { type: "single", src: myPhoto }
//
// OPTION B — Before & After:
//   1. Copy BOTH photos to: src/assets/images/
//   2. Import them:
//        import myBefore from "@/assets/images/my-before.jpg";
//        import myAfter  from "@/assets/images/my-after.jpg";
//   3. Set  image: { type: "before_after", before: myBefore, after: myAfter }
//
// OPTION C — No image yet (placeholder shown automatically):
//      image: null
// ============================================================

// ── Imports ─────────────────────────────────────────────────
// Replace each `null` with a real import when you have the photo.
//
import bathroomBefore from "@/assets/images/before bathroom 1.jpg";
import bathroomAfter from "@/assets/images/after bathroom 1.jpg";
import bathroomBefore2 from "@/assets/images/before bathroom 3.jpg";
import bathroomAfter2 from "@/assets/images/after bathroom 3.jpg";
import bathroomBefore3 from "@/assets/images/before bathroom 4.jpg";
import bathroomAfter3 from "@/assets/images/after bathroom 4.jpg";
// ─────────────────────────────────────────────────────────────

type SingleImage = { type: "single"; src: string };
type BeforeAfterImage = { type: "before_after"; before: string; after: string };
type ProjectImage = SingleImage | BeforeAfterImage | null;

const PROJECTS: {
  id: string;
  title: string;
  description: string;
  service: string;
  badge: string;
  image: ProjectImage;
}[] = [
  {
    id: "refreshing-bathroom",
    title: "Refreshing Bathroom Retreat",
    description:
      "A spa-inspired bathroom remodel with polished tile, soft lighting, and modern plumbing upgrades.",
    service: "bathroom_remodeling",
    badge: "🛁",
    image: {
      type: "before_after",
      before: bathroomBefore,
      after: bathroomAfter,
    },
  },
  {
    id: "refreshing-bathroom",
    title: "Refreshing Bathroom Retreat",
    description:
      "A spa-inspired bathroom remodel with polished tile, soft lighting, and modern plumbing upgrades.",
    service: "bathroom_remodeling",
    badge: "🛁",
    image: {
      type: "before_after",
      before: bathroomBefore2,
      after: bathroomAfter2,
    },
  },
  {
    id: "refreshing-bathroom",
    title: "Refreshing Bathroom Retreat",
    description:
      "A spa-inspired bathroom remodel with polished tile, soft lighting, and modern plumbing upgrades.",
    service: "bathroom_remodeling",
    badge: "🛁",
    image: {
      type: "before_after",
      before: bathroomBefore3,
      after: bathroomAfter3,
    },
  },
  {
    id: "sunny-kitchen",
    title: "Sunny Kitchen Makeover",
    description:
      "A bright kitchen renovation with durable cabinetry, smart storage, and coastal-inspired finishes.",
    service: "kitchen_remodeling",
    badge: "🍽️",
    // ✏️ Replace null with: { type: "before_after", before: sunnyKitchenBefore, after: sunnyKitchenAfter }
    image: null,
  },
  {
    id: "smooth-plumbing",
    title: "Smooth Plumbing Upgrade",
    description:
      "A clean plumbing refresh that delivers fast fixtures, leak-free pipes, and reliable permit-ready work.",
    service: "general_plumbing",
    badge: "🔧",
    image: null,
  },
  {
    id: "fresh-paint",
    title: "Fresh Paint Revival",
    description:
      "Interior and exterior painting that brings new life to surfaces with crisp color and neat finishes.",
    service: "painting",
    badge: "🎨",
    image: null,
  },
  {
    id: "coastal-complete",
    title: "Coastal Complete Renovation",
    description:
      "A full remodeling project combining kitchen, bathroom, and living area updates for a seamless home flow.",
    service: "general_contractor",
    badge: "🏗️",
    image: null,
  },
  {
    id: "bright-bath",
    title: "Bright Bath Remodel",
    description:
      "A compact bathroom redesign with crisp lines, smart storage, and energized coastal details.",
    service: "bathroom_remodeling",
    badge: "✨",
    image: null,
  },
  {
    id: "custom-kitchen",
    title: "Custom Kitchen Refresh",
    description:
      "A tailored kitchen project with premium surfaces, a bold island accent, and efficient workflow planning.",
    service: "kitchen_remodeling",
    badge: "🔪",
    image: null,
  },
  {
    id: "colorful-home",
    title: "Colorful Home Update",
    description:
      "Interior painting and trim work that creates a fresh, inviting atmosphere throughout the home.",
    service: "painting",
    badge: "🌈",
    image: null,
  },
];

// ── Sub-components ───────────────────────────────────────────

/** Shown when image === null */
function ImagePlaceholder({ badge }: { badge: string }) {
  return (
    <div className="relative w-full h-52 rounded-2xl overflow-hidden bg-white/5 flex flex-col items-center justify-center gap-2 border border-dashed border-(--color-border-dark)">
      <span className="text-4xl opacity-40">{badge}</span>
      <span className="text-xs text-(--color-text-muted) opacity-60">
        Photo coming soon
      </span>
    </div>
  );
}

/** Single finished-project image */
function SingleImageView({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="w-full h-52 rounded-2xl overflow-hidden">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

/** Before / After toggle */
function BeforeAfterView({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <div className="relative w-full h-52 rounded-2xl overflow-hidden">
      {/* Images */}
      <img
        src={before}
        alt={`${alt} — before`}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          showAfter ? "opacity-0" : "opacity-100"
        }`}
      />
      <img
        src={after}
        alt={`${alt} — after`}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          showAfter ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Toggle pill */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex rounded-full overflow-hidden border border-white/20 shadow-lg text-xs font-semibold">
        <button
          type="button"
          onClick={() => setShowAfter(false)}
          className={`px-3 py-1.5 transition-colors duration-200 ${
            !showAfter
              ? "bg-(--color-primary) text-white"
              : "bg-black/50 text-white/70 hover:text-white"
          }`}
        >
          Before
        </button>
        <button
          type="button"
          onClick={() => setShowAfter(true)}
          className={`px-3 py-1.5 transition-colors duration-200 ${
            showAfter
              ? "bg-(--color-primary) text-white"
              : "bg-black/50 text-white/70 hover:text-white"
          }`}
        >
          After
        </button>
      </div>

      {/* Badge top-left */}
      <div className="absolute top-3 left-3 rounded-full bg-black/50 px-2 py-0.5 text-xs font-semibold text-white/80 backdrop-blur-sm">
        Before & After
      </div>
    </div>
  );
}

/** Renders the correct image variant based on the `image` field */
function ProjectMedia({
  image,
  title,
  badge,
}: {
  image: ProjectImage;
  title: string;
  badge: string;
}) {
  if (!image) return <ImagePlaceholder badge={badge} />;
  if (image.type === "single")
    return <SingleImageView src={image.src} alt={title} />;
  return (
    <BeforeAfterView before={image.before} after={image.after} alt={title} />
  );
}

// ── Page ─────────────────────────────────────────────────────

type FilterKey = "all" | string;

export default function GalleryPage() {
  const { t } = useTranslation();
  const [selectedService, setSelectedService] = useState<FilterKey>("all");

  const filters = useMemo(
    () => [
      { key: "all" as const, label: t("services.gallery.filter.all") },
      ...APP_SERVICES.map((service) => ({
        key: service.key as FilterKey,
        label: t(`services.${service.key}.title`),
      })),
    ],
    [t],
  );

  const filteredProjects = useMemo(
    () =>
      selectedService === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.service === selectedService),
    [selectedService],
  );

  return (
    <Layout>
      <SEOHead
        title="Aqua Remodeling LLC - Our Projects"
        description="Explore completed Aqua Remodeling projects by service type, with a fun interactive gallery and easy filter controls."
        pathname="/gallery"
      />

      <section className="max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-(--color-primary)">
            {t("common.gallery")}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t("services.gallery.title")}
          </h1>
          <p className="mt-5 text-(--color-text-muted) text-base leading-8">
            {t("services.gallery.intro")}
          </p>
        </div>

        {/* Filter bar */}
        <div className="mt-10 rounded-3xl border border-(--color-border-dark) bg-(--color-bg-surface) p-5 shadow-[0_20px_60px_-32px_rgba(0,0,0,0.55)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">
                {t("services.gallery.filter.title")}
              </h2>
              <p className="mt-1 text-sm text-(--color-text-muted)">
                {filteredProjects.length}{" "}
                {filteredProjects.length === 1 ? "project" : "projects"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  aria-pressed={selectedService === filter.key}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:ring-offset-2 ${
                    selectedService === filter.key
                      ? "border-(--color-primary) bg-(--color-primary) text-white shadow-lg"
                      : "border-(--color-border-dark) bg-transparent text-(--color-text-muted) hover:border-(--color-primary) hover:text-white"
                  }`}
                  onClick={() => setSelectedService(filter.key)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-(--color-border-dark) bg-(--color-bg-surface) p-10 text-center">
              <p className="text-lg font-medium text-white">
                {t("services.gallery.empty")}
              </p>
            </div>
          ) : (
            filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group rounded-[2rem] border border-(--color-border-dark) bg-(--color-bg-surface) p-6 transition duration-300 hover:-translate-y-1 hover:border-(--color-primary) hover:bg-(--color-bg-light)"
              >
                {/* Image area */}
                <ProjectMedia
                  image={project.image}
                  title={project.title}
                  badge={project.badge}
                />

                {/* Service badge */}
                <div className="mt-5 inline-flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-2 text-sm font-semibold text-white shadow-sm">
                  <span>{project.badge}</span>
                  <span>{t(`services.${project.service}.title`)}</span>
                </div>

                <h2 className="mt-4 text-xl font-bold text-white transition-colors group-hover:text-(--color-primary)">
                  {project.title}
                </h2>
                <p className="mt-3 text-(--color-text-muted) leading-7">
                  {project.description}
                </p>
              </article>
            ))
          )}
        </div>
      </section>
    </Layout>
  );
}
