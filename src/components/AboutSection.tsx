import React from 'react';
import { Box, Paper, Typography, Link, useMediaQuery, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { DISPLAY_NAME, ABOUT_BIO } from '../constants';
import { useColorTheme } from '../context/ColorThemeContext';
import { useElementSize } from '../hooks/useElementSize';
import ExpertiseCards from './ExpertiseCards';

const PAPER_WIDTH_HEIGHT_MATCH_THRESHOLD = 648;

const INLINE_LINKS = new Map<string, string>([
  [
    "University of Washington's Intelligent Networks Laboratory",
    'https://depts.washington.edu/biocomp/people.html',
  ],
  ['review and fork the project on GitHub Pages', 'https://github.com/kate-codes/Gitsite-Example'],
]);

const renderParagraph = (raw: string, linkColor: string): React.ReactNode => {
  let parts: React.ReactNode[] = [raw];
  for (const [text, url] of INLINE_LINKS) {
    parts = parts.flatMap((part) => {
      if (typeof part !== 'string') {
        return [part];
      }
      const idx = part.indexOf(text);
      if (idx === -1) {
        return [part];
      }
      return [
        part.slice(0, idx),
        <Link
          key={url}
          href={url}
          target='_blank'
          rel='noopener noreferrer'
          sx={{ color: linkColor }}
        >
          {text}
        </Link>,
        part.slice(idx + text.length),
      ];
    });
  }
  return <>{parts}</>;
};

const AboutSection: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useColorTheme();
  const theme = useTheme();
  const isRowLayout = useMediaQuery(theme.breakpoints.up('lg'));
  const {
    ref: paperRef,
    width: paperWidth,
    height: paperHeight,
  } = useElementSize<HTMLDivElement>();
  const matchHeight =
    isRowLayout && paperWidth >= PAPER_WIDTH_HEIGHT_MATCH_THRESHOLD ? paperHeight : undefined;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', lg: 'row' },
        alignItems: 'flex-start',
        gap: 3,
        width: '100%',
        px: '3%',
      }}
    >
      <Box sx={{ flexShrink: 0, maxWidth: { xs: '100%', lg: 560 }, width: '100%' }}>
        <ExpertiseCards matchHeight={matchHeight} />
      </Box>
      <Paper
        ref={paperRef}
        elevation={3}
        sx={{
          padding: { xs: 4, sm: 6 },
          flexGrow: 1,
          minWidth: 0,
          borderRadius: 2,
          backgroundColor: colors.paperBackground,
          borderTop: `4px solid ${colors.cardAccentBorder}`,
        }}
      >
        <Typography
          variant='h4'
          component='h2'
          sx={{ color: colors.cardHeadingText, fontWeight: 700, marginBottom: 2 }}
        >
          {DISPLAY_NAME}
        </Typography>
        {ABOUT_BIO.map((paragraph, i) => {
          const isLast = i === ABOUT_BIO.length - 1;
          return (
            <Typography
              key={i}
              variant='body1'
              sx={{
                color: colors.defaultText,
                lineHeight: 1.8,
                marginBottom: isLast ? 0 : 2,
              }}
            >
              {renderParagraph(paragraph, colors.linkColor)}
              {isLast && (
                <>
                  {' '}
                  Here is the{' '}
                  <Link
                    component='button'
                    onClick={() => navigate('/palette')}
                    sx={{
                      color: colors.linkColor,
                      verticalAlign: 'baseline',
                      cursor: 'pointer',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      font: 'inherit',
                    }}
                  >
                    palette used for this website
                  </Link>
                  , which you can also export if you like.
                </>
              )}
            </Typography>
          );
        })}
      </Paper>
    </Box>
  );
};

export default AboutSection;
