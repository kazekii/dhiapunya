import { useState } from 'react';
import { User } from 'lucide-react';
import { CharacterProfile } from '../../types';

interface CharacterAvatarProps {
  character: CharacterProfile;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'card';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CharacterAvatarProps['size']>, string> = {
  xs: 'w-7 h-7 rounded-full',
  sm: 'w-11 h-11 rounded-2xl',
  md: 'w-16 h-16 rounded-2xl',
  lg: 'w-24 h-24 rounded-3xl',
  card: 'w-full aspect-square rounded-2xl',
};

export function CharacterAvatar({
  character,
  size = 'md',
  className = '',
}: CharacterAvatarProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border ${character.theme.border} ${character.theme.surface} shrink-0 ${SIZE_CLASSES[size]} ${className}`}
    >
      {!hasError ? (
        <img
          src={character.imageSrc}
          alt={character.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div
          className={`w-full h-full flex flex-col items-center justify-center gap-1 p-2 ${character.theme.accent}`}
          role="img"
          aria-label={character.imageAlt}
        >
          <User className={size === 'xs' ? 'w-3.5 h-3.5' : 'w-6 h-6'} aria-hidden="true" />
          {size !== 'xs' && size !== 'sm' && (
            <span className="font-display text-xs font-semibold">{character.name}</span>
          )}
        </div>
      )}
    </div>
  );
}
