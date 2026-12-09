export type SocialPlatform = "discord" | "messenger" | "facebook" | "instagram" | "tiktok";

export const socialLinks: Array<{
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
}> = [
  { platform: "discord", label: "Discord", handle: "", url: "" },
  { platform: "messenger", label: "Messenger", handle: "", url: "" },
  { platform: "facebook", label: "Facebook", handle: "", url: "" },
  { platform: "instagram", label: "Instagram", handle: "", url: "" },
  { platform: "tiktok", label: "TikTok", handle: "", url: "" },
];

export const activeSocialLinks = socialLinks.filter((social) => social.url.trim().length > 0);
