import Image from "next/image";

// Product photo, or a quiet tile with the product's initial when no image is set yet.
export function ProductImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  imageClassName = "",
}: {
  src: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized={src.endsWith(".svg")}
          priority={priority}
          sizes={sizes}
          className={`object-cover ${imageClassName}`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-display text-display font-semibold text-forest/20">
          {alt.charAt(0)}
        </div>
      )}
    </div>
  );
}
