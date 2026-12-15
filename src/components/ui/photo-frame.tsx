import * as React from 'react'
import { cn } from '@/lib/utils'

type PhotoFrameProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  /** The .jpg fallback path, e.g. /images/places/pena-palace.jpg. The -800/-1600.webp siblings are derived from it. */
  src?: string
  alt: string
  /** CSS aspect-ratio, e.g. "4/5". Omit to fill the parent (give the parent a size). */
  ratio?: string
  /** Placeholder colour behind the stripes (data colour). */
  tone?: string
  /** Above the fold: load eagerly with high priority. */
  priority?: boolean
  /** The sizes attribute for the webp srcset. */
  sizes?: string
  imgClassName?: string
  children?: React.ReactNode
}

/** "/images/a/b.jpg" → "/images/a/b" */
const baseOf = (src: string) => src.replace(/\.(jpe?g|png|webp)$/i, '')

/**
 * A photo over the striped tone placeholder. Uses <picture> with webp at 800w/1600w and the jpg fallback.
 * The placeholder stays visible until the image loads, and stays if the file is missing.
 */
function PhotoFrame({
  src,
  alt,
  ratio,
  tone,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className,
  imgClassName,
  style,
  children,
  ...props
}: PhotoFrameProps) {
  const [loadedSrc, setLoadedSrc] = React.useState<string | null>(null)
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null)
  const loaded = !!src && loadedSrc === src
  const failed = !!src && failedSrc === src
  const base = src ? baseOf(src) : ''

  return (
    <div
      data-slot="photo-frame"
      data-state={loaded ? 'loaded' : failed ? 'missing' : 'loading'}
      className={cn('photo-ph relative overflow-hidden', className)}
      style={{ aspectRatio: ratio, ...(tone ? { '--tone': tone } : null), ...style } as React.CSSProperties}
      {...props}
    >
      {src && !failed && (
        <picture>
          <source type="image/webp" srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`} sizes={sizes} />
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            ref={(el) => {
              // Cached images can finish before React attaches onLoad.
              if (el?.complete && el.naturalWidth > 0 && loadedSrc !== src) setLoadedSrc(src)
            }}
            onLoad={() => setLoadedSrc(src)}
            onError={() => setFailedSrc(src)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
              loaded ? 'opacity-100' : 'opacity-0',
              imgClassName,
            )}
          />
        </picture>
      )}
      {/* Keep the description for screen readers when the photo is missing. */}
      {(failed || !src) && alt && (
        <span role="img" aria-label={alt} className="absolute inset-0" />
      )}
      {children}
    </div>
  )
}

export { PhotoFrame }
