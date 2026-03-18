import { getPlans } from "../lib/api";

const CheckIcon = ({ color = "#3b82f6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const FreePlanIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="none"
    stroke="#6b7280"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const BasicPlanIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="none"
    stroke="#3b82f6"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const AdvancedPlanIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="none"
    stroke="#8b5cf6"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
const BTN_CLASSES = {
  gray: "bg-gray-900 text-white hover:bg-gray-700",
  blue: "bg-blue-500 text-white hover:bg-blue-600",
  pink: "bg-pink-500 text-white hover:bg-pink-600",
  purple: "bg-purple-500 text-white hover:bg-purple-600",
};

const CARD_CLASSES = {
  default: "bg-white border border-gray-200",
  popular: "bg-white border-2 border-blue-500 shadow-xl",
};
const PLAN_ICONS = {
  "Free Plan": <FreePlanIcon />,
  "Basic Plan": <BasicPlanIcon />,
  "Advanced Plan": <AdvancedPlanIcon />,
};

export default function Pricing() {
  const { data, isLoading } = getPlans();
  const plans = data?.data ?? [];

  if (isLoading) return <section id="pricing" />;

  return (
    <section id="pricing" className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-semibold text-blue-500 uppercase tracking-widest">
            Pricing Plans
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">
            Choose Your Perfect Plan
          </h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            Select the plan that best fits your skincare journey. Upgrade or
            downgrade anytime.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-7 flex flex-col ${plan.card_class} transition-all`}
            >
              {/* Most Popular Badge */}
              {!!plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-500 text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Icon + Name */}
              <div
                className={`w-10 h-10 ${plan.icon_bg} rounded-xl flex items-center justify-center mb-4`}
              >
                {PLAN_ICONS[plan.name] ?? <FreePlanIcon />}
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">
                {plan.name}
              </h3>
              <p className="text-xs text-gray-500 mb-5">{plan.tagline}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">
                  {plan.price}
                </span>
                <span className="text-sm text-gray-500 ml-1">
                  {plan.period}
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-2.5 mb-8 flex-1">
                {(plan.features ?? []).map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-xs text-gray-600"
                  >
                    <span className="mt-0.5 flex-shrink-0">
                      <CheckIcon color="#3b82f6" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${BTN_CLASSES[plan.btn_class] ?? BTN_CLASSES.gray}`}
              >
                {plan.btn_label}
              </button>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-gray-400 mt-10">
          All plans include a 14-day money-back guarantee. No questions asked.
        </p>
      </div>
    </section>
  );
}
