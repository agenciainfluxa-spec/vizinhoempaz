import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface BookImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function BookImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
}: BookImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 rounded-xl bg-petrol-50 px-4 py-8 text-center text-petrol-800 ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="h-8 w-8 opacity-75" aria-hidden="true" />
        <span className="max-w-[180px] text-xs font-medium leading-snug text-petrol-900">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={wrapperClassName}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`block w-full h-auto object-contain ${className}`}
      />
    </div>
  );
}
