export function ItemImage({
  id,
  alt = "",
  className,
}: {
  id: string;
  alt?: string;
  className?: string;
}) {
  return (
    <img
      draggable="false"
      alt={alt}
      src={`/${id}.webp`}
      className={className}
    />
  );
}
