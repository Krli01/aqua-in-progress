import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { APP_SERVICES } from "../../config/constants";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const ServicesSection: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleClick = (serviceKey: string) => {
    navigate(`/contact?service=${serviceKey}`);
    setTimeout(() => {
      const el = document.getElementById("contact");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const { ref: revealRef, revealClassName } = useScrollReveal();

  return (
    <section
      ref={revealRef}
      className={`relative w-full bg-(--color-bg-light) py-20 md:py-32 overflow-hidden transition-all duration-700 ease-out will-change-transform ${revealClassName}`}
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-linear-to-r from-transparent via-(--color-primary)/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-(--color-bg-dark) mb-4">
            {t("services.title")}
          </h2>
          <p className="text-lg text-[rgb(100,98,92)] max-w-2xl mx-auto">
            {t("services.subtitle")}
          </p>
        </div>

        {/* Lista de servicios alternados */}
        <div className="flex flex-col gap-16 sm:gap-20 md:gap-24">
          {APP_SERVICES.map((service, index) => {
            const isImageLeft = index % 2 === 0;
            return (
              <div
                key={service.key}
                id={service.key}
                className={`flex flex-col ${isImageLeft ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-8 md:gap-12 lg:gap-16 transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_22px_50px_-30px_rgba(15,23,42,0.8)]`}
              >
                {/* Imagen */}
                <div className="w-full md:w-5/12">
                  <div className="relative overflow-hidden rounded-2xl shadow-lg group">
                    <img
                      src={service.image}
                      alt={t(`services.${service.key}.title`)}
                      className="w-full h-60 sm:h-68 md:h-76 lg:h-88 object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-(--color-bg-dark)/20 to-transparent" />
                  </div>
                </div>

                {/* Info */}
                <div className="w-full md:w-5/12">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-(--color-bg-dark) mb-4">
                    {t(`services.${service.key}.title`)}
                  </h3>
                  <p className="text-[rgb(100,98,92)] text-base sm:text-lg leading-relaxed mb-6">
                    {t(`services.${service.key}.description`)}
                  </p>
                  <button
                    onClick={() => handleClick(service.key)}
                    className="inline-flex items-center gap-2 text-(--color-primary) font-semibold hover:text-(--color-primary-hover) transition-colors group/link cursor-pointer bg-transparent border-none p-0 text-base"
                  >
                    {t("services.cta") || "Solicitar información"}
                    <svg
                      className="w-4 h-4 transition-transform group-hover/link:translate-x-1"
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
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
