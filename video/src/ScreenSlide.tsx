import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';

export interface ScreenSlideProps {
  imagePath: string;
  kicker: string;
  title: string;
  subtitle: string;
}

export const ScreenSlide: React.FC<ScreenSlideProps> = ({
  imagePath,
  kicker,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 110], [1, 1.05], {
    extrapolateRight: 'clamp',
  });
  const textOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const textY = interpolate(frame, [6, 22], [18, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0A0C', overflow: 'hidden' }}>
      <Img
        src={staticFile(imagePath)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(10,10,12,0.12) 0%, rgba(10,10,12,0.45) 60%, rgba(10,10,12,0.92) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: 64,
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: '0.14em',
            color: '#94A3B8',
            marginBottom: 10,
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 600,
            color: '#FFFFFF',
            lineHeight: 1.12,
            marginBottom: 10,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 22,
            color: '#CBD5E1',
            maxWidth: 920,
            lineHeight: 1.45,
          }}
        >
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};
