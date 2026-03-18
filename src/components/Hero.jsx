import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { getHeroSlides } from "../lib/api";

const AppleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

const GooglePlayIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M3.18 23.76c.35.2.74.24 1.12.12l12.64-7.03-2.75-2.78-11.01 9.69zm-1.12-21.5c-.06.2-.06.42 0 .64V21.1c0 .22.06.44.12.62l.06.06 11.25-11.25v-.26L2.12 2.2l-.06.06zM20.56 10.4l-2.47-1.4-3.1 3.1 3.1 3.1 2.5-1.4c.7-.4.7-1.04 0-1.44l-.03.04zM4.3.24L16.94 7.27l-2.75 2.78L3.18.36C3.53.24 3.94.04 4.3.24z" />
  </svg>
);

export default function Hero() {
  const { data, isLoading } = getHeroSlides();
  const slides = data?.data ?? [];

  if (isLoading) return <section id="home" className="h-[480px]" />;

  return (
    <section id="home" className="relative">
      <style>{`
        .hero-swiper .swiper-pagination {
          bottom: 24px !important;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
        }
        .hero-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgba(255,255,255,0.45);
          opacity: 1;
          border-radius: 9999px;
          transition: all 0.3s ease;
          margin: 0 !important;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          width: 24px;
          background: white;
        }
        .hero-swiper,
        .hero-swiper .swiper-wrapper,
        .hero-swiper .swiper-slide {
          height: 480px !important;
        }
      `}</style>

      <Swiper
        className="hero-swiper"
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        speed={700}
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={slide.id ?? i}>
            <div
              className="relative h-full flex items-center overflow-hidden"
              style={{ background: slide.bg_gradient }}
            >
              {/* BG image */}
              {slide.image && (
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url('${import.meta.env.VITE_SITE_URL}/${slide.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center right",
                    mixBlendMode: "overlay",
                  }}
                />
              )}

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-blue-900 opacity-35" />

              {/* Content */}
              <div className="relative max-w-6xl mx-auto px-6 py-20 z-10 w-full">
                <div className="max-w-lg">
                  {/* Badge */}
                  {slide.badge && (
                    <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-5 backdrop-blur-sm">
                      {slide.badge}
                    </span>
                  )}

                  {/* Heading */}
                  {slide.heading && (
                    <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
                      {slide.heading}
                    </h1>
                  )}

                  {/* Sub */}
                  {slide.sub && (
                    <p className="text-blue-100 text-sm md:text-base mb-8 leading-relaxed max-w-md">
                      {slide.sub}
                    </p>
                  )}

                  {/* App Store Buttons */}
                  {!!slide.show_buttons && (
                    <div className="flex flex-wrap gap-4">
                      <a
                        href="#"
                        className="flex items-center gap-3 bg-black text-white px-5 py-3 rounded-xl hover:bg-gray-900 transition-colors"
                      >
                        <AppleIcon />
                        <div>
                          <div className="text-[9px] text-gray-300 leading-none">
                            Download on the
                          </div>
                          <div className="text-sm font-semibold leading-tight">
                            App Store
                          </div>
                        </div>
                      </a>

                      <a
                        href="#"
                        className="flex items-center gap-3 bg-white text-gray-900 px-5 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                      >
                        <GooglePlayIcon />
                        <div>
                          <div className="text-[9px] text-gray-500 leading-none">
                            GET IT ON
                          </div>
                          <div className="text-sm font-semibold leading-tight">
                            Google Play
                          </div>
                        </div>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
