/**
 * Responsive local photo: AVIF, then WebP, then JPG, each in two widths.
 * Files live in public/images as <name>-<width>.<ext> (see README).
 */
interface PictureProps {
  name: string;
  widths: [number, number];
  /** Intrinsic size of the large file, to reserve space and avoid layout jumps. */
  width: number;
  height: number;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

export function Picture({ name, widths, width, height, alt, sizes, className = '', priority = false }: PictureProps) {
  const set = (ext: string) => widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(', ');
  const priorityAttr = priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {};
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`/images/${name}-${widths[1]}.jpg`}
        srcSet={set('jpg')}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={className}
        {...priorityAttr}
      />
    </picture>
  );
}
