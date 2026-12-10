import { Section } from "@/components/ui/section"
import { EyebrowLabel } from "@/components/ui/eyebrow-label"
import Link from "next/link"
import { siteConfig } from "@/lib/site-config"
import { MixcloudIcon } from "@/components/ui/social-icons"

export function Mixes() {
  const url = siteConfig.mixes.url
  if (!url) return null

  return (
    <Section id="mixes" tone="ink">
      <div className="max-w-3xl mb-12">
        <EyebrowLabel className="mb-4">On the decks</EyebrowLabel>
        <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[-0.015em] text-ivory">
          Sets that set the tempo.
        </h2>
        <p className="mt-6 max-w-xl text-ivory/60 leading-relaxed">
          A recent open-format set from Urban Rooftop. Press play and hear how he reads a room.
        </p>
      </div>
      <div className="rounded-sm border border-ivory/8 bg-ivory/[0.02] overflow-hidden">
        <iframe
          title="DJ Trey — recent mix"
          width="100%"
          height="120"
          allow="autoplay"
          loading="lazy"
          src={url}
          className="block border-0"
        />
      </div>
      <Link
        href={siteConfig.socials.mixcloud.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/70 hover:text-champagne transition-colors"
      >
        <MixcloudIcon size={14} />
        More mixes on Mixcloud
      </Link>
    </Section>
  )
}
