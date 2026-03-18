import useClientApi from "../hooks/useClientApi";

export const systemSetting = () => {
  return useClientApi({
    method: "get",
    key: ["system-setting"],
    endpoint: `/api/site-settings`,
  });
};

export const getHeroSlides = () => {
  return useClientApi({
    method: "get",
    key: ["hero-slides"],
    endpoint: `/api/home/hero-slides`,
  });
};

export const getAboutSection = () => {
  return useClientApi({
    method: "get",
    key: ["about-section"],
    endpoint: `/api/home/about-section`,
  });
};

export const getServices = () => {
  return useClientApi({
    method: "get",
    key: ["services"],
    endpoint: `/api/home/services`,
  });
};

export const getPlans = () => {
  return useClientApi({
    method: "get",
    key: ["plans"],
    endpoint: `/api/home/plans`,
  });
};

export const getFaqs = () => {
  return useClientApi({
    method: "get",
    key: ["faqs"],
    endpoint: `/api/home/faqs`,
  });
};

export const getDynamicPage = (slug) => {
  return useClientApi({
    method: "get",
    key: ["dynamic-page", slug],
    endpoint: `/api/pages/${slug}`,
  });
};

export const getSocialLinks = () => {
  return useClientApi({
    method: "get",
    key: ["social-links"],
    endpoint: `/api/social-links`,
  });
};
