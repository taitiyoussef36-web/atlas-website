interface LogoProps {
  className?: string;
}

export default function Logo({ className = 'h-10 w-10' }: LogoProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}Gemini_Generated_Image.png`}
      alt="Atlas Fit Studio"
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
