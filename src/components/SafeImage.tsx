import {Car} from 'lucide-react';
import {useState} from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({src, alt, className = '', loading = 'lazy'}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6 text-center text-slate-300 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Car className="mb-2 h-8 w-8 text-blue-400" aria-hidden="true" />
        <span className="max-w-xs text-xs font-medium text-slate-300">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
