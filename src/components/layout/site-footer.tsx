import { Container } from '@/components/layout/container'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line/80 bg-surface/60 sm:mt-20">
      <Container className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-7">
        <p className="font-display text-lg leading-none font-semibold tracking-[-0.02em] text-ink">
          Recetas de <span className="text-accent">Meza</span> a tu mesa
        </p>
        <p className="max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-right sm:text-[13px]">
          Las recetas son sugerencias generadas con IA: revisa alérgenos y
          cocina los alimentos por completo.
        </p>
      </Container>
    </footer>
  )
}
