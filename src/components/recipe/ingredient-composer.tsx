'use client'

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from 'react'
import { LoaderCircle, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DEMO_INPUT } from '@/data/mock-recipes'
import { parseIngredients } from '@/lib/recipe'

const MAX_TEXTAREA_HEIGHT = 220

interface IngredientComposerProps {
  onGenerate: (rawInput: string) => void
  isLoading: boolean
  textareaRef?: RefObject<HTMLTextAreaElement | null>
  initialValue?: string
}

export function IngredientComposer({
  onGenerate,
  isLoading,
  textareaRef,
  initialValue = DEMO_INPUT,
}: IngredientComposerProps) {
  const [value, setValue] = useState(initialValue)
  const [error, setError] = useState<string | null>(null)
  const internalRef = useRef<HTMLTextAreaElement>(null)

  const setTextareaRef = useCallback(
    (node: HTMLTextAreaElement | null) => {
      internalRef.current = node
      if (textareaRef) textareaRef.current = node
    },
    [textareaRef],
  )

  const ingredientCount = useMemo(() => parseIngredients(value).length, [value])

  const resizeTextarea = useCallback(() => {
    const textarea = internalRef.current
    if (!textarea) return

    textarea.style.height = 'auto'
    const nextHeight = Math.min(textarea.scrollHeight, MAX_TEXTAREA_HEIGHT)
    textarea.style.height = `${nextHeight}px`
    textarea.style.overflowY =
      textarea.scrollHeight > MAX_TEXTAREA_HEIGHT ? 'auto' : 'hidden'
  }, [])

  useEffect(() => {
    resizeTextarea()
  }, [value, resizeTextarea])

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setValue(event.target.value)
    if (error) setError(null)
  }

  const submit = () => {
    if (isLoading) return

    if (parseIngredients(value).length === 0) {
      setError('Añade al menos un ingrediente para generar recetas.')
      internalRef.current?.focus()
      return
    }

    setError(null)
    onGenerate(value)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    submit()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    const isComposing = event.nativeEvent.isComposing || event.keyCode === 229

    if (event.key === 'Enter' && !event.shiftKey && !isComposing) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isLoading}
      className={`rounded-card border bg-surface p-3 shadow-composer transition duration-200 sm:p-4 ${
        error
          ? 'border-warning/60'
          : 'border-line/80 focus-within:border-accent/60 focus-within:ring-4 focus-within:ring-accent/10'
      }`}
    >
      <div className="flex items-center justify-between gap-3 px-2 pt-1 sm:px-3">
        <label
          htmlFor="ingredients"
          className="text-[11px] font-semibold tracking-[0.16em] text-ink-muted uppercase sm:text-xs"
        >
          Ingredientes
          <span className="hidden sm:inline"> disponibles</span>
        </label>
        <span
          aria-hidden="true"
          className="shrink-0 text-xs font-medium whitespace-nowrap text-ink-muted tabular-nums"
        >
          {ingredientCount === 0
            ? 'Sin ingredientes'
            : `${ingredientCount} ${ingredientCount === 1 ? 'ingrediente' : 'ingredientes'}`}
        </span>
      </div>

      <textarea
        id="ingredients"
        name="ingredients"
        ref={setTextareaRef}
        rows={2}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        readOnly={isLoading}
        placeholder="p. ej., pollo, arroz, tomate, ajo…"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="go"
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error ? 'ingredients-help ingredients-error' : 'ingredients-help'
        }
        className="mt-2 block max-h-[220px] min-h-[84px] w-full resize-none bg-transparent px-2 text-[17px] leading-relaxed text-ink placeholder:text-ink-muted/55 read-only:cursor-default read-only:text-ink-muted focus-visible:outline-none sm:px-3 sm:text-lg"
      />

      {error && (
        <p
          id="ingredients-error"
          role="alert"
          className="mt-1 px-2 text-sm font-medium text-warning sm:px-3"
        >
          {error}
        </p>
      )}

      <div className="mt-3 flex flex-col gap-3 border-t border-line/70 px-1 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-2">
        <p
          id="ingredients-help"
          className="text-xs leading-relaxed text-ink-muted sm:text-[13px]"
        >
          Separa los ingredientes con comas
          <span className="hidden sm:inline">
            {' '}
            o saltos de línea y pulsa{' '}
            <kbd className="inline-flex rounded-md border border-line bg-surface-muted px-1.5 py-0.5 font-sans text-[11px] font-semibold text-ink-muted">
              Intro
            </kbd>
          </span>
          .
        </p>

        <Button
          type="submit"
          size="lg"
          disabled={isLoading}
          className="w-full shrink-0 sm:w-auto sm:min-w-[200px]"
        >
          {isLoading ? (
            <>
              <LoaderCircle
                aria-hidden="true"
                className="size-[18px] motion-safe:animate-spin"
              />
              Generando…
            </>
          ) : (
            <>
              <Sparkles aria-hidden="true" className="size-[18px]" />
              Generar recetas
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
