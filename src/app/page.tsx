import { PageLayout, Heading, Label, Stack, Text } from '@primer/react'
import Link from 'next/link'
import { MaintenanceRequestForm } from '@/components/maintenance-request-form'

function SiteHeader() {
  return (
    <header className="site-header">
      <Stack direction="horizontal" align="center" justify="space-between" gap="normal">
        <Link className="brand" href="/" aria-label="Maintenance Request home">
          <span className="brand-mark" aria-hidden="true">
            <Text size="small" weight="semibold">M</Text>
          </span>
          <Stack direction="vertical" gap="none">
            <Text size="small" weight="semibold">Maintenance Request</Text>
            <Text size="small" className="brand-caption">Resident support</Text>
          </Stack>
        </Link>
        <Label variant="accent">RESIDENT PORTAL</Label>
      </Stack>
    </header>
  )
}

function RequestGuidance() {
  return (
    <aside className="support-panel" aria-label="Request guidance">
      <Stack direction="vertical" gap="normal">
        <Text size="small" weight="semibold" className="section-kicker">
          AFTER YOU SEND IT
        </Text>
        <Heading as="h2" variant="small">What happens next</Heading>
        <ol className="process-list">
          <li>
            <Text as="span" size="small" weight="semibold">We review your request</Text>
            <Text as="p" size="small" className="support-copy">
              Your details help us send the right person to the right place.
            </Text>
          </li>
          <li>
            <Text as="span" size="small" weight="semibold">We follow up by email</Text>
            <Text as="p" size="small" className="support-copy">
              We&apos;ll use the address you provide if we need more information.
            </Text>
          </li>
          <li>
            <Text as="span" size="small" weight="semibold">Our team handles the repair</Text>
            <Text as="p" size="small" className="support-copy">
              Include when the issue started and anything that may help with diagnosis.
            </Text>
          </li>
        </ol>
      </Stack>

      <div className="urgent-note">
        <Text size="small" weight="semibold">Need immediate help?</Text>
        <Text as="p" size="small" className="support-copy">
          For active leaks, electrical hazards, or another immediate safety concern,
          contact your property manager directly.
        </Text>
      </div>
    </aside>
  )
}

export default function Home() {
  return (
    <PageLayout containerWidth="large" padding="normal">
      <SiteHeader />
      <main className="request-page">
        <section className="page-intro" aria-labelledby="page-title">
          <Label variant="accent">HOME CARE</Label>
          <Heading as="h1" variant="large" id="page-title" className="page-title">
            Let us know what needs fixing.
          </Heading>
          <Text as="p" size="medium" className="intro-copy">
            Share a few details and our maintenance team will take it from here.
            This form is for non-emergency repairs.
          </Text>
        </section>

        <div className="request-layout">
          <MaintenanceRequestForm />
          <RequestGuidance />
        </div>
      </main>
      <footer className="site-footer">
        <Text as="p" size="small" className="brand-caption">
          Your request is stored for the property team to review.
        </Text>
        <Text size="small" className="brand-caption">
          Resident support
        </Text>
      </footer>
    </PageLayout>
  )
}
