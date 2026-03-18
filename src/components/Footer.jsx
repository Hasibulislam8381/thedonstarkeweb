import { Link } from "react-router-dom";
import { systemSetting, getSocialLinks } from "../lib/api";

const LogoIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
  >
    <circle
      cx="16"
      cy="16"
      r="15"
      fill="#1a1a2e"
      stroke="#333"
      strokeWidth="1"
    />
    <path
      d="M16 8c-2 0-5 2-6 5s0 7 3 9c1 .7 2 1 3 1s2-.3 3-1c3-2 4-6 3-9-1-3-4-5-6-5z"
      fill="#e8d5c4"
    />
    <path
      d="M13 11c-.5 1-1 3 0 5"
      stroke="#c4a882"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);

const FacebookIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const TwitterIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);
const InstagramIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.06 6.06l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const MapPinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const QUICK_LINKS = ["Home", "About Us", "Services", "Pricing"];
const LEGAL_LINKS = [
  { label: "Terms & Conditions", slug: "terms-conditions" },
  { label: "Privacy Policy", slug: "privacy-policy" },
];

export default function Footer() {
  const { data, isLoading } = systemSetting();
  const { data: socialData } = getSocialLinks();
  const system = data?.data ?? {};
  const socials = socialData?.data ?? [];
  console.log(socials);
  const SOCIAL_ICON_MAP = {
    facebook: FacebookIcon,
    twitter: TwitterIcon,
    instagram: InstagramIcon,
    linkedin: LinkedinIcon,
  };

  if (isLoading) return null;
  const CONTACT_INFO = [
    { icon: <MailIcon />, text: system.email ?? "support@acneiq.com" },
    { icon: <PhoneIcon />, text: system.phone ?? "+1 (555) 123-4567" },
    {
      icon: <MapPinIcon />,
      text: system.address ?? "123 Wellness Street",
      multiline: true,
    },
  ];

  return (
    <footer className="bg-[#0d1b2e] text-gray-400">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-gray-700">
                {system.footer_logo ? (
                  <img
                    src={`${import.meta.env.VITE_SITE_URL}/${system.footer_logo}`}
                    alt={system.system_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <LogoIcon />
                )}
              </div>
              <span className="text-white font-bold text-lg">
                {system.system_name ?? "AcneIQ"}
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-5">
              {system.description ??
                "Your personal path to clear, healthy skin"}
            </p>
            {/* Brand section এ */}
            <div className="flex items-center gap-4">
              {socials.map((social, i) => {
                const Icon =
                  SOCIAL_ICON_MAP[social.social_media?.toLowerCase()];
                if (!Icon) return null;
                return (
                  <a
                    key={i}
                    href={social.profile_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-white transition-colors"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-3">
              {LEGAL_LINKS.map((link) => (
                <li key={link.slug}>
                  <Link
                    to={`/page/${link.slug}`}
                    className="text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              {CONTACT_INFO.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-gray-500"
                >
                  <span className="mt-0.5 flex-shrink-0">{item.icon}</span>
                  {item.multiline ? (
                    <span>
                      {item.text.split("\n").map((line, j) => (
                        <span key={j}>
                          {line}
                          {j === 0 && <br />}
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-5 text-center text-sm text-gray-600">
          {system.copyright_text ?? "© 2026 AcneIQ. All rights reserved."}
        </div>
      </div>
    </footer>
  );
}
