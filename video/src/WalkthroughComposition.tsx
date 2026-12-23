import React from 'react';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { ScreenSlide } from './ScreenSlide';

const SCREENS = [
  {
    imagePath: 'screens/01-home.png',
    kicker: 'QUBITHRS TECHNOLOGY SOLUTIONS',
    title: 'Enterprise Web, AI & Cloud Engineering',
    subtitle: 'Production web platforms, autonomous AI workflows, and zero-trust defense systems.',
  },
  {
    imagePath: 'screens/02-divisions.png',
    kicker: 'CORE DIVISIONS',
    title: 'Five Specialized Engineering Divisions',
    subtitle: 'Data Analytics & BI, AI Automation, Custom Web, Cloud & DevOps, and Cybersecurity.',
  },
  {
    imagePath: 'screens/03-portfolio.png',
    kicker: 'PORTFOLIO SHOWCASE',
    title: 'Seven Real Engineering Builds & Prototypes',
    subtitle: 'Guardian Angel, RUVI, Qubit, Argus Vision, Exam Engine, Event Tracker & Prompt Pirates.',
  },
  {
    imagePath: 'screens/04-drawer.png',
    kicker: 'SERVICES',
    title: 'Explore our services',
    subtitle: 'Choose a service to see deliverables, examples and project timelines.',
  },
  {
    imagePath: 'screens/05-contact.png',
    kicker: 'START YOUR PROJECT',
    title: 'Scope Your Next Build in Minutes',
    subtitle: 'Direct solutions-engineer review within 24 hours with NDA-ready milestone scoping.',
  },
];

export const WalkthroughComposition: React.FC = () => {
  return (
    <TransitionSeries>
      {SCREENS.map((screen, idx) => (
        <React.Fragment key={screen.imagePath}>
          <TransitionSeries.Sequence durationInFrames={114}>
            <ScreenSlide {...screen} />
          </TransitionSeries.Sequence>
          {idx < SCREENS.length - 1 ? (
            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({ durationInFrames: 15 })}
            />
          ) : null}
        </React.Fragment>
      ))}
    </TransitionSeries>
  );
};
