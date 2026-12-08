import { IconBrandGithub, IconExternalLink } from '@tabler/icons-react'
import { createFileRoute } from '@tanstack/react-router'
import { Band, BandHeading } from '@/components/layout/band'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [{ title: 'About · WarpTV' }] }),
  component: AboutPage,
})

const GITHUB = 'https://github.com/BioHazard786'

function ExternalButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Button size="xl" nativeButton={false} render={<a href={href} target="_blank" rel="noreferrer" />}>
      {children}
    </Button>
  )
}

function AboutPage() {
  return (
    <>
      <Band tone="story" className="max-w-3xl">
        <BandHeading as="h1" title="Free Live TV.">
          WarpTV browses and plays the channels in the public iptv-org catalog. <b>It hosts none of them:</b> every
          stream belongs to its broadcaster.
        </BandHeading>
        <div className="flex flex-wrap gap-2">
          <ExternalButton href="https://github.com/iptv-org/iptv">
            <IconExternalLink /> iptv-org
          </ExternalButton>
        </div>
      </Band>

      <Band tone="club" className="max-w-3xl">
        <BandHeading title="Warp Family.">
          WarpTV is part of Warp, a family of <b>small open-source tools.</b>
        </BandHeading>
        <div className="flex flex-wrap gap-2">
          <ExternalButton href="https://warplabs.info">
            <IconExternalLink /> warplabs.info
          </ExternalButton>
          <ExternalButton href={`${GITHUB}/warptv`}>
            <IconBrandGithub /> WarpTV source
          </ExternalButton>
        </div>
      </Band>

      <Band tone="specs" className="max-w-3xl">
        <BandHeading title="The Developer.">
          Built and maintained by <b>Mohd Zaid.</b> Everything here is open source: bug reports, ideas and pull
          requests are welcome!
        </BandHeading>
        <div className="flex flex-wrap gap-2">
          <ExternalButton href={GITHUB}>
            <IconBrandGithub /> @BioHazard786
          </ExternalButton>
        </div>
      </Band>
    </>
  )
}
