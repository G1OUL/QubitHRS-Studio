import React from 'react';
import { Composition } from 'remotion';
import { WalkthroughComposition } from './WalkthroughComposition';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="QubitHRSDemo"
      component={WalkthroughComposition}
      durationInFrames={510}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
