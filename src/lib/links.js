import { portfolioData } from '../data';

const { whatsappUrl, resumeUrl } = portfolioData.personalInfo;

export const resumeHref = `${import.meta.env.BASE_URL}${resumeUrl.replace(/^\//, '')}`;

export function whatsappLink(message) {
  const text = message?.trim();
  return text ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : whatsappUrl;
}
