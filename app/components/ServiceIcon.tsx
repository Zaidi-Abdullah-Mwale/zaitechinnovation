import { Bot, Megaphone, PanelsTopLeft, PenTool, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import type { ServiceSlug } from "../lib/services";

const icons: Record<ServiceSlug, LucideIcon> = {
  "web-development": PanelsTopLeft,
  "custom-software": Workflow,
  "mobile-apps": Smartphone,
  "digital-marketing": Megaphone,
  "branding-design": PenTool,
  "ai-automation": Bot,
};

export default function ServiceIcon({ slug, className }: { slug: ServiceSlug; className?: string }) {
  const Icon = icons[slug];
  return <Icon aria-hidden strokeWidth={1.5} className={className} />;
}
