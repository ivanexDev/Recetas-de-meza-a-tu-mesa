import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { RecipeExperience } from '@/components/recipe/recipe-experience'

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
        <RecipeExperience />
      </main>
      <SiteFooter />
    </div>
  )
}
