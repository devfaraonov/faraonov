import { Send } from "lucide-react";
import type { ContactId } from "@/config/site";

interface IconProps {
  className?: string;
  size?: number;
}

/** GitHub-подобная иконка (ветвление в круге) в единой линейной стилистике Lucide. */
export function GitHubIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="9" cy="8" r="1.6" />
      <circle cx="9" cy="16" r="1.6" />
      <circle cx="15" cy="10.5" r="1.6" />
      <path d="M9 9.6v4.8M15 12.1c0 1.9-2.800 2.100-6 2.500" />
    </svg>
  );
}

/** Discord-подобная иконка (чат-маска с глазами). */
export function DiscordIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 6.500c1.600-.9 3.200-1.400 5-1.400s3.400.5 5 1.400c1.700 2.600 2.600 5.600 2.600 9-1.200.9-2.600 1.500-4 1.900l-.9-1.600M7 6.500C5.300 9.100 4.400 12.100 4.400 15.500c1.200.9 2.600 1.500 4 1.900l.9-1.600" />
      <path d="M9 15.200c2 .7 4 .7 6 0" />
      <circle cx="9.200" cy="11.200" r="1.100" />
      <circle cx="14.800" cy="11.200" r="1.100" />
    </svg>
  );
}

export function ContactIcon({ id, className, size = 24 }: IconProps & { id: ContactId }) {
  if (id === "github") return <GitHubIcon className={className} size={size} />;
  if (id === "discord") return <DiscordIcon className={className} size={size} />;
  return <Send className={className} size={size} strokeWidth={1.6} aria-hidden="true" />;
}
