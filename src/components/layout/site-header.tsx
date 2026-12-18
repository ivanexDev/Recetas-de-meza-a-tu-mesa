import { ChefHat } from 'lucide-react'
import { Container } from '@/components/layout/container'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-canvas/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <a
          href="#inicio"
          aria-label="Recetas de Meza a tu mesa, volver al inicio"
          className="-ml-1 inline-flex min-h-11 items-center gap-2.5 rounded-full py-1 pr-2 pl-1"
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-accent text-white shadow-[0_10px_20px_-12px_rgba(216,27,91,0.9)]"
          >
            <ChefHat className="size-[18px]" strokeWidth={2.2} />
          </span>
          <span
            aria-hidden="true"
            className="font-display text-[18px] leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[22px] sm:leading-none"
          >
            Recetas de <span className="text-accent">Meza</span> a tu mesa
          </span>
        </a>
        <p className="hidden text-right text-xs leading-snug font-medium text-ink-muted sm:block sm:text-sm">
          Cocina con lo que tienes
        </p>
      </Container>
    </header>
  )
}
