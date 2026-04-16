import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// ============================================================
// HOW TO ADD IMAGES — same rules as gallery.tsx
// ============================================================
//
// OPTION A — Single finished image:
//   1. Copy your photo to: src/assets/images/
//   2. Import it:  import myPhoto from "@/assets/images/my-photo.jpg";
//   3. Set  image: { type: "single", src: myPhoto }
//
// OPTION B — Before & After:
//   1. Import both photos.
//   2. Set  image: { type: "before_after", before: myBefore, after: myAfter }
//
// OPTION C — No image yet:
//      image: null
// ============================================================

// ── Imports ──────────────────────────────────────────────────
//import bathroomBefore from "@/assets/images/before bathroom 1.jpg";

// ─────────────────────────────────────────────────────────────

type SingleImage = { type: "single"; src: string };
type BeforeAfterImage = { type: "before_after"; before: string; after: string };
type ProjectImage = SingleImage | BeforeAfterImage | null;

const FEATURED_PROJECTS: {
  id: string;
  badge: string;
  service: string;
  title: string;
  description: string;
  image: ProjectImage;
}[] = [
  {
    id: "sunny-kitchen",
    badge: "🍽️",
    service: "kitchen_remodeling",
    title: "Sunny Kitchen Makeover",
    description:
      "A bright kitchen renovation with durable cabinetry, smart storage, and coastal-inspired finishes.",
    // ✏️ Replace null with: { type: "before_after", before: sunnyKitchenBefore, after: sunnyKitchenAfter }
    image: null,
  },
  {
    id: "coastal-complete",
    badge: "🏗️",
    service: "general_contractor",
    title: "Coastal Complete Renovation",
    description:
      "A full remodeling project combining kitchen, bathroom, and living area updates for a seamless home flow.",
    image: null,
  },
];

// ── Sub-components ───────────────────────────────────────────

function ImagePlaceholder({ badge }: { badge: string }) {
  return (
    <div className="w-full h-44 rounded-2xl flex flex-col items-center justify-center gap-2 bg-white/5 border border-dashed border-(--color-border-dark)">
      <span className="text-3xl opacity-30">{badge}</span>
      <span className="text-xs text-(--color-text-muted) opacity-50">
        Photo coming soon
      </span>
    </div>
  );
}

function SingleImageView({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="w-full h-44 rounded-2xl overflow-hidden">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

function BeforeAfterView({
  before,
  after,
  alt,
}: {
  before: string;
  after: string;
  alt: string;
}) {
  return (
    <div className="relative w-full h-44 rounded-2xl overflow-hidden">
      <div className="absolute inset-0 flex">
        <div className="w-1/2 overflow-hidden">
          <img
            src={before}
            alt={`${alt} — before`}
            className="w-[200%] h-full object-cover"
          />
        </div>
        <div className="w-1/2 overflow-hidden">
          <img
            src={after}
            alt={`${alt} — after`}
            className="w-[200%] h-full object-cover -translate-x-full"
          />
        </div>
      </div>
      {/* Divider line */}
      <div className="absolute inset-y-0 left-1/2 w-px bg-white/40" />
      {/* Labels */}
      <div className="absolute bottom-2 left-3 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white/80 backdrop-blur-sm">
        Before
      </div>
      <div className="absolute bottom-2 right-3 rounded-full bg-(--color-primary)/80 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
        After
      </div>
    </div>
  );
}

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

// ── Section ──────────────────────────────────────────────────

export const FeaturedProjectsSection: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { ref: revealRef, revealClassName } = useScrollReveal();

  return (
    <section
      ref={revealRef}
      className={`relative w-full bg-(--color-bg-dark) py-20 md:py-32 overflow-hidden transition-all duration-700 ease-out will-change-transform ${revealClassName}`}
    >
      {/* Top separator line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-(--color-primary)/30 to-transparent" />

      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(255,255,255,0.3),transparent)]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-(--color-primary)">
            {t("featured_projects.badge")}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t("featured_projects.title")}
          </h2>
          <p className="text-lg text-(--color-text-muted) max-w-2xl mx-auto leading-relaxed">
            {t("featured_projects.subtitle")}
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group rounded-[2rem] border border-(--color-border-dark) bg-(--color-bg-surface) p-7 transition duration-300 hover:-translate-y-1.5 hover:border-(--color-primary)/60 hover:bg-(--color-bg-light) hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] cursor-default"
            >
              {/* Image area */}
              <ProjectMedia
                image={project.image}
                title={project.title}
                badge={project.badge}
              />

              {/* Service badge */}
              <div className="mt-5 inline-flex items-center gap-2.5 rounded-2xl bg-white/5 px-4 py-2 text-sm font-semibold text-white shadow-sm">
                <span>{project.badge}</span>
                <span>{t(`services.${project.service}.title`)}</span>
              </div>

              {/* Title */}
              <h3 className="mt-4 text-xl font-bold text-white transition-colors group-hover:text-(--color-primary) leading-snug">
                {project.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-(--color-text-muted) leading-7 text-sm">
                {project.description}
              </p>

              {/* Bottom accent */}
              <div className="mt-6 h-px w-full bg-linear-to-r from-(--color-primary)/30 to-transparent transition-all duration-300 group-hover:from-(--color-primary)/60" />
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col items-center gap-3">
          <button
            onClick={() => navigate("/gallery")}
            className="inline-flex items-center gap-2.5 bg-(--color-primary) hover:bg-(--color-primary-hover) text-white font-semibold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-300 text-base"
          >
            {t("featured_projects.cta")}
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
          <p className="text-xs text-(--color-text-muted)">
            {t("featured_projects.cta_hint")}
          </p>
        </div>
      </div>
    </section>
  );
};
