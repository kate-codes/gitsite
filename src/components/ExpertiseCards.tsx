import React from 'react';
import { useMediaQuery } from '@mui/material';
import { useColorTheme } from '../context/ColorThemeContext';
import { useInteractiveCardGrid } from '../hooks/useInteractiveCardGrid';
import { palette, supplementaryDarkSkyPalette } from '../theme/palette';
import fullStackArt from '../assets/images/expertise/fullstack.svg?raw';
import backendArt from '../assets/images/expertise/backend.svg?raw';
import frontendArt from '../assets/images/expertise/frontend.svg?raw';
import apiArchitectArt from '../assets/images/expertise/api-architect.svg?raw';
import cloudPlatformsArt from '../assets/images/expertise/cloud.svg?raw';
import aiMachineLearningArt from '../assets/images/expertise/ai.svg?raw';
import technicalLeadershipArt from '../assets/images/expertise/leadership.svg?raw';
import '../styles/ExpertiseCards.css';

const FULL_STACK_DESCRIPTION =
  'Senior full-stack engineer who ships production systems end-to-end across frontend, backend, and cloud platforms, with a focus on scalable architecture and maintainable code.';
const BACKEND_DESCRIPTION =
  'Classical Computer Science (B.S.) foundation with backend depth in Java, Python, C++, and C# (.NET), building scalable systems for enterprise and startup environments.';
const FRONTEND_DESCRIPTION =
  'Frontend specialist crafting performant, accessible (WCAG) interfaces in React with JavaScript and TypeScript, translating design systems into production-ready components.';
const API_ARCHITECT_DESCRIPTION =
  'Designs and implements highly available REST and GraphQL APIs at enterprise scale, with security built in from day one.';
const CLOUD_PLATFORMS_DESCRIPTION =
  'Hands-on software architectect for CI/CD composition, compute, containers, serverless, and distributed systems in production across AWS, Google Cloud, and Azure.';
const AI_MACHINE_LEARNING_DESCRIPTION =
  'Ships production AI systems with agentic workflows, ANNs, CNNs, GANs, and computer vision solutions for real world problems.';
const TECHNICAL_LEADERSHIP_DESCRIPTION =
  'Mentors engineers and leads cross-functional teams, delivering results at institutional scale.';

const cards = [
  {
    title: 'Full-Stack',
    description: FULL_STACK_DESCRIPTION,
    art: fullStackArt,
    compactArt: false,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <polygon points='12 2 2 7 12 12 22 7 12 2' />
        <polyline points='2 17 12 22 22 17' />
        <polyline points='2 12 12 17 22 12' />
      </svg>
    ),
  },
  {
    title: 'Backend',
    description: BACKEND_DESCRIPTION,
    art: backendArt,
    compactArt: true,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <ellipse cx='12' cy='5' rx='10' ry='3' />
        <path d='M2 5V19A10 3 0 0 0 22 19V5' />
        <path d='M2 12A10 3 0 0 0 22 12' />
      </svg>
    ),
  },
  {
    title: 'Frontend',
    description: FRONTEND_DESCRIPTION,
    art: frontendArt,
    compactArt: true,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <rect width='20' height='14' x='2' y='3' rx='2' />
        <line x1='8' x2='16' y1='21' y2='21' />
        <line x1='12' x2='12' y1='17' y2='21' />
      </svg>
    ),
  },
  {
    title: 'API Architect',
    description: API_ARCHITECT_DESCRIPTION,
    art: apiArchitectArt,
    compactArt: false,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <rect width='20' height='8' x='2' y='2' rx='2' ry='2' />
        <rect width='20' height='8' x='2' y='14' rx='2' ry='2' />
        <line x1='6' x2='6.01' y1='6' y2='6' />
        <line x1='6' x2='6.01' y1='18' y2='18' />
      </svg>
    ),
  },
  {
    title: 'Cloud Platforms',
    description: CLOUD_PLATFORMS_DESCRIPTION,
    art: cloudPlatformsArt,
    compactArt: false,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z' />
      </svg>
    ),
  },
  {
    title: 'AI & ML',
    description: AI_MACHINE_LEARNING_DESCRIPTION,
    art: aiMachineLearningArt,
    compactArt: true,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M12 8V4H8' />
        <rect width='16' height='12' x='4' y='8' rx='2' />
        <path d='M2 14h2' />
        <path d='M20 14h2' />
        <path d='M15 13v2' />
        <path d='M9 13v2' />
      </svg>
    ),
  },
  {
    title: 'Technical Leadership',
    description: TECHNICAL_LEADERSHIP_DESCRIPTION,
    art: technicalLeadershipArt,
    compactArt: false,
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' />
        <circle cx='9' cy='7' r='4' />
        <path d='M22 21v-2a4 4 0 0 0-3-3.87' />
        <path d='M16 3.13a4 4 0 0 1 0 7.75' />
      </svg>
    ),
  },
];

const MOBILE_HIDDEN_CARD_TITLES = ['Backend', 'Frontend', 'API Architect'];

interface ExpertiseCardsProps {
  matchHeight?: number;
}

const ExpertiseCards: React.FC<ExpertiseCardsProps> = ({ matchHeight }) => {
  const { isDarkMode } = useColorTheme();
  const { listRef } = useInteractiveCardGrid();
  const isMobile = !useMediaQuery('(min-width: 960px)');

  const visibleCards = isMobile
    ? cards.filter((card) => !MOBILE_HIDDEN_CARD_TITLES.includes(card.title))
    : cards;

  const cardColors = isDarkMode
    ? {
        '--card-bg': supplementaryDarkSkyPalette.colors.midnightNavy.hex,
        '--card-border': supplementaryDarkSkyPalette.colors.mutedOlive.hex,
        '--card-text': supplementaryDarkSkyPalette.colors.neutralCream.hex,
      }
    : {
        '--card-bg': palette.colors.floralWhite.hex,
        '--card-border': palette.colors.rosyTaupe.hex,
        '--card-text': palette.colors.ashBrown.hex,
      };

  return (
    <div className='expertise-cards' style={cardColors as React.CSSProperties}>
      <ul
        ref={listRef}
        style={{
          gridTemplateColumns: Array(visibleCards.length).fill('1fr').join(' '),
          ...(matchHeight ? { height: matchHeight } : {}),
        }}
      >
        {visibleCards.map((card) => (
          <li key={card.title} data-active='false'>
            <article>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              {card.icon}
              <span
                className={card.compactArt ? 'card-art card-art--compact' : 'card-art'}
                // anchor each SVG to its own top-right corner instead of centering, so it
                // reads as pinned to the card's corner rather than floating mid-card
                dangerouslySetInnerHTML={{
                  __html: card.art.replace('<svg ', '<svg preserveAspectRatio="xMaxYMin meet" '),
                }}
              />
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExpertiseCards;
