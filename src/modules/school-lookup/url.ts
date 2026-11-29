import { env } from "@/config/env";

export function schoolLoginUrl(slug: string): string {
  return env.NEXT_PUBLIC_ROUTING_MODE === "SUBDOMAIN"
    ? `https://${slug}.${env.NEXT_PUBLIC_ROOT_DOMAIN}/login`
    : `/s/${slug}/login`;
}
