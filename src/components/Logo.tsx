interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <picture>
      <source type="image/webp" srcSet="/images/logo-leev-112.webp" />
      <img
        src="/images/logo-leev-112.png"
        alt="Leev Luxury Stays"
        width={56}
        height={56}
        className={`h-14 w-14 object-contain ${className}`}
      />
    </picture>
  );
}
