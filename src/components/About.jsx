import { getAboutSection } from "../lib/api";

const PersonalizedCareIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    fill="none"
    stroke="#4A90D9"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const ExpertSupportIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    fill="none"
    stroke="#4A90D9"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const FEATURE_ICONS = {
  "Personalized Care": <PersonalizedCareIcon />,
  "Expert Support": <ExpertSupportIcon />,
};

export default function About() {
  const { data, isLoading } = getAboutSection();
  const about = data?.data ?? [];

  if (isLoading) return <section id="about" />;
  return (
    <section id="about" className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left: Image with floating card */}
          <div className="relative flex-shrink-0 w-full md:w-[320px]">
            <div className="rounded-2xl overflow-hidden h-72 md:h-80 bg-amber-900">
              <img
                src={`${import.meta.env.VITE_SITE_URL}/${about.image}`}
                alt="Skincare products"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating stats card */}
            <div className="absolute bottom-4 right-4 md:-right-6 bg-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="white"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <div>
                <div className="text-xl font-bold text-gray-900 leading-none">
                  {about.stats_number}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {about.stats_label}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="flex-1">
            <span className="text-xs font-semibold text-blue-500 uppercase tracking-widest">
              {about.badge}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4 leading-tight">
              {about.heading}
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-3">
              {about.description_1}
            </p>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              {about.description_2}
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {(about.features ?? []).map((feature) => (
                <div key={feature.title} className="flex items-start gap-3">
                  <div className="w-10 h-10 border border-blue-200 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-50">
                    {FEATURE_ICONS[feature.title] ?? <PersonalizedCareIcon />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
