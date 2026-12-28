interface LogoProps {
  className?: string;
}

const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

function BrandIcon({
  path,
  alt,
  className = "",
  invertOnDark = false,
}: {
  path: string;
  alt: string;
  className?: string;
  invertOnDark?: boolean;
}) {
  return (
    <img
      src={`${DEVICON_BASE}/${path}.svg`}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      className={`object-contain ${invertOnDark ? "brightness-0 invert opacity-90" : ""} ${className}`}
    />
  );
}

export const TechLogos = {
  React: ({ className }: LogoProps) => (
    <BrandIcon path="react/react-original" alt="React" className={className} />
  ),
  ReactNative: ({ className }: LogoProps) => (
    <BrandIcon path="react/react-original" alt="React Native" className={className} />
  ),
  Flutter: ({ className }: LogoProps) => (
    <BrandIcon path="flutter/flutter-original" alt="Flutter" className={className} />
  ),
  TailwindCSS: ({ className }: LogoProps) => (
    <BrandIcon path="tailwindcss/tailwindcss-original" alt="Tailwind CSS" className={className} />
  ),
  Kotlin: ({ className }: LogoProps) => (
    <BrandIcon path="kotlin/kotlin-original" alt="Kotlin" className={className} />
  ),
  SpringBoot: ({ className }: LogoProps) => (
    <BrandIcon path="spring/spring-original" alt="Spring Boot" className={className} />
  ),
  Django: ({ className }: LogoProps) => (
    <BrandIcon path="django/django-plain" alt="Django" className={className} invertOnDark />
  ),
  Laravel: ({ className }: LogoProps) => (
    <BrandIcon path="laravel/laravel-original" alt="Laravel" className={className} />
  ),
  PHP: ({ className }: LogoProps) => (
    <BrandIcon path="php/php-original" alt="PHP" className={className} />
  ),
  WordPress: ({ className }: LogoProps) => (
    <BrandIcon path="wordpress/wordpress-plain" alt="WordPress" className={className} invertOnDark />
  ),
  Python: ({ className }: LogoProps) => (
    <BrandIcon path="python/python-original" alt="Python" className={className} />
  ),
  Cpp: ({ className }: LogoProps) => (
    <BrandIcon path="cplusplus/cplusplus-original" alt="C++" className={className} />
  ),
  CSharp: ({ className }: LogoProps) => (
    <BrandIcon path="csharp/csharp-original" alt="C#" className={className} />
  ),
  Java: ({ className }: LogoProps) => (
    <BrandIcon path="java/java-original" alt="Java" className={className} />
  ),
  Linux: ({ className }: LogoProps) => (
    <BrandIcon path="linux/linux-original" alt="Linux" className={className} />
  ),
  Docker: ({ className }: LogoProps) => (
    <BrandIcon path="docker/docker-original" alt="Docker" className={className} />
  ),
  Git: ({ className }: LogoProps) => (
    <BrandIcon path="git/git-original" alt="Git" className={className} />
  ),
  Firebase: ({ className }: LogoProps) => (
    <BrandIcon path="firebase/firebase-original" alt="Firebase" className={className} />
  ),
  TypeScript: ({ className }: LogoProps) => (
    <BrandIcon path="typescript/typescript-original" alt="TypeScript" className={className} />
  ),
  JavaScript: ({ className }: LogoProps) => (
    <BrandIcon path="javascript/javascript-original" alt="JavaScript" className={className} />
  ),
  Android: ({ className }: LogoProps) => (
    <BrandIcon path="android/android-original" alt="Android" className={className} />
  ),
  NodeJS: ({ className }: LogoProps) => (
    <BrandIcon path="express/express-original" alt="Express.js" className={className} invertOnDark />
  ),
  PostgreSQL: ({ className }: LogoProps) => (
    <BrandIcon path="postgresql/postgresql-original" alt="PostgreSQL" className={className} />
  ),
  MySQL: ({ className }: LogoProps) => (
    <BrandIcon path="mysql/mysql-original" alt="MySQL" className={className} />
  ),
  MongoDB: ({ className }: LogoProps) => (
    <BrandIcon path="mongodb/mongodb-original" alt="MongoDB" className={className} />
  ),
  Supabase: ({ className }: LogoProps) => (
    <BrandIcon path="supabase/supabase-original" alt="Supabase" className={className} />
  ),
};
