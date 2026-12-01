import React, { useEffect, useMemo } from 'react';
import { Box, Button, Paper, Typography, useMediaQuery } from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import { HelloWorldCardProps } from '../types';
import {
  APP_BUTTON_TEXT,
  APP_HERO_CODE_FILENAME,
  APP_HERO_FEEDBACK_LABEL,
  APP_HERO_SIGNIFIER_LABEL,
  APP_HERO_STATUS,
  DISPLAY_NAME,
  RESUME_HEADLINE,
  RESUME_TAGLINE,
} from '../constants';
import { useColorTheme } from '../context/ColorThemeContext';
import { useTypewriterEffect } from '../hooks/useTypewriterEffect';

const HERO_TYPEWRITER_DELAY_MS = 900;
const TITLE_BLOCK_LINES = ['SHEET 1/1', 'SCALE NTS', 'DRAWN K.S.', 'REV 1.0'];

type CodeTokenRole = 'punctuation' | 'key' | 'string';

interface CodeToken {
  text: string;
  role: CodeTokenRole;
}

const HERO_CODE_TOKENS: CodeToken[] = [
  { text: 'const ', role: 'punctuation' },
  { text: 'kate', role: 'key' },
  { text: ' = {\n', role: 'punctuation' },
  { text: '  name', role: 'key' },
  { text: ': ', role: 'punctuation' },
  { text: `'${DISPLAY_NAME}'`, role: 'string' },
  { text: ',\n', role: 'punctuation' },
  { text: '  role', role: 'key' },
  { text: ': ', role: 'punctuation' },
  { text: `'${RESUME_HEADLINE}'`, role: 'string' },
  { text: ',\n', role: 'punctuation' },
  { text: '  focus', role: 'key' },
  { text: ': ', role: 'punctuation' },
  { text: `'${RESUME_TAGLINE}'`, role: 'string' },
  { text: ',\n', role: 'punctuation' },
  { text: '  status', role: 'key' },
  { text: ': ', role: 'punctuation' },
  { text: `'${APP_HERO_STATUS}'`, role: 'string' },
  { text: ',\n', role: 'punctuation' },
  { text: '};', role: 'punctuation' },
];

const HERO_CODE_FULL_TEXT = HERO_CODE_TOKENS.map((token) => token.text).join('');

const renderTypedLines = (
  revealedLength: number,
  roleColorMap: Record<CodeTokenRole, string>
): React.ReactNode[][] => {
  const lines: React.ReactNode[][] = [[]];
  let offset = 0;

  for (let i = 0; i < HERO_CODE_TOKENS.length; i++) {
    const token = HERO_CODE_TOKENS[i];
    const tokenEnd = offset + token.text.length;

    if (revealedLength <= offset) {
      break;
    }

    const visibleText =
      revealedLength >= tokenEnd ? token.text : token.text.slice(0, revealedLength - offset);

    const [firstSegment, ...restSegments] = visibleText.split('\n');

    if (firstSegment) {
      lines[lines.length - 1].push(
        <Box key={`${i}-0`} component='span' sx={{ color: roleColorMap[token.role] }}>
          {firstSegment}
        </Box>
      );
    }

    restSegments.forEach((segment, segmentIndex) => {
      lines.push([]);
      if (segment) {
        lines[lines.length - 1].push(
          <Box
            key={`${i}-${segmentIndex + 1}`}
            component='span'
            sx={{ color: roleColorMap[token.role] }}
          >
            {segment}
          </Box>
        );
      }
    });

    offset = tokenEnd;

    if (revealedLength < tokenEnd) {
      break;
    }
  }

  return lines;
};

const HelloWorldCard: React.FC<HelloWorldCardProps> = ({ onButtonClick }) => {
  const { colors } = useColorTheme();
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const reducedMotionCommand = useMemo(
    () => (prefersReducedMotion ? { open: true, version: 1 } : undefined),
    [prefersReducedMotion]
  );

  const { displayedText, isTyping, handleToggle } = useTypewriterEffect(
    HERO_CODE_FULL_TEXT,
    undefined,
    reducedMotionCommand
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const timer = setTimeout(() => handleToggle(), HERO_TYPEWRITER_DELAY_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  const roleColorMap: Record<CodeTokenRole, string> = {
    punctuation: colors.resumeMutedText,
    key: colors.resumeSubheadingText,
    string: colors.cardHeadingText,
  };

  const annotationLabelSx = {
    fontFamily: 'monospace',
    fontSize: '0.6rem',
    letterSpacing: '0.06em',
    textTransform: 'uppercase' as const,
    color: colors.resumeMutedText,
    whiteSpace: 'nowrap' as const,
  };

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: { xs: 3, md: 4 },
      }}
    >
      {/* Static, always-present content for screen readers and reduced-motion users */}
      <Typography component='h1' sx={visuallyHidden}>
        {`${DISPLAY_NAME} — ${RESUME_HEADLINE}. ${RESUME_TAGLINE}`}
      </Typography>

      {/* Decorative hero content, positioned on the page-level blueprint grid */}
      <Box
        aria-hidden='true'
        sx={{
          position: 'relative',
          width: '100%',
          maxWidth: { xs: '100%', md: 900, lg: 1100 },
          padding: { xs: 3, sm: 5 },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: { xs: 1.5, md: 2 },
        }}
      >
        {/* FEEDBACK annotation */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            alignItems: 'flex-start',
            width: '100%',
            maxWidth: { md: 820, lg: 1000 },
          }}
        >
          <Typography sx={annotationLabelSx}>{APP_HERO_FEEDBACK_LABEL}</Typography>
          <Box
            sx={{ width: 64, height: '1px', backgroundColor: colors.cardAccentBorder, mt: 0.5 }}
          />
        </Box>

        {/* Code editor window */}
        <Paper
          elevation={4}
          sx={{
            width: '100%',
            maxWidth: { xs: '100%', md: 820, lg: 1000 },
            borderRadius: 2,
            overflow: 'hidden',
            border: `1px solid ${colors.cardAccentBorder}`,
            backgroundColor: colors.paperBackground,
          }}
        >
          {/* Title bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 1.5,
              py: 1,
              backgroundColor: colors.headerBackground,
              borderBottom: `2px solid ${colors.cardAccentBorder}`,
            }}
          >
            <Box sx={{ display: 'flex', gap: 0.75 }}>
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: colors.cardAccentBorder,
                }}
              />
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: colors.cardAccentBorder,
                  opacity: 0.7,
                }}
              />
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: colors.cardAccentBorder,
                  opacity: 0.45,
                }}
              />
            </Box>
            <Box
              sx={{
                ml: 1,
                px: 1,
                py: 0.25,
                borderRadius: 1,
                backgroundColor: colors.paperBackground,
              }}
            >
              <Typography
                variant='caption'
                sx={{ fontFamily: 'monospace', color: colors.cardHeadingText }}
              >
                {APP_HERO_CODE_FILENAME}
              </Typography>
            </Box>
          </Box>

          {/* Typed, syntax-tinted code body */}
          <Box
            component='pre'
            sx={{
              margin: 0,
              padding: { xs: 2, sm: 3, md: 4, lg: 5 },
              fontFamily: 'monospace',
              fontSize: { xs: '0.8rem', sm: '1rem', md: '1.15rem', lg: '1.3rem' },
              lineHeight: 1.6,
              whiteSpace: 'pre-wrap',
            }}
          >
            {renderTypedLines(displayedText.length, roleColorMap).map(
              (lineNodes, lineIndex, allLines) => (
                <Box
                  key={lineIndex}
                  component='div'
                  sx={{
                    whiteSpace: 'pre-wrap',
                    overflowWrap: 'break-word',
                    // hanging indent: wrapped continuation of a long value reads
                    // as an indented code line instead of a reflowed paragraph
                    pl: '2ch',
                    textIndent: '-2ch',
                  }}
                >
                  {lineNodes}
                  {isTyping && lineIndex === allLines.length - 1 && (
                    <Box
                      component='span'
                      sx={{
                        display: 'inline-block',
                        width: '2px',
                        height: '1em',
                        backgroundColor: colors.resumeAccent,
                        verticalAlign: 'text-bottom',
                        ml: '1px',
                        '@keyframes blink': {
                          '0%, 100%': { opacity: 1 },
                          '50%': { opacity: 0 },
                        },
                        animation: 'blink 0.7s step-start infinite',
                      }}
                    />
                  )}
                </Box>
              )
            )}
          </Box>
        </Paper>

        {/* Drafting title block */}
        <Box
          sx={{
            display: { xs: 'none', sm: 'block' },
            alignSelf: 'flex-end',
            border: `1px solid ${colors.cardAccentBorder}40`,
            borderRadius: 0.5,
            px: 1,
            py: 0.5,
            backgroundColor: colors.paperBackground,
          }}
        >
          {TITLE_BLOCK_LINES.map((line) => (
            <Typography
              key={line}
              component='div'
              sx={{
                fontFamily: 'monospace',
                fontSize: '0.55rem',
                lineHeight: 1.3,
                letterSpacing: '0.03em',
                color: colors.resumeMutedText,
                textAlign: 'right',
              }}
            >
              {line}
            </Typography>
          ))}
        </Box>
      </Box>

      {/* CTA — outside the aria-hidden backdrop */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
        <Box
          aria-hidden='true'
          sx={{
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <Typography sx={annotationLabelSx}>{APP_HERO_SIGNIFIER_LABEL}</Typography>
          <Box sx={{ width: '1px', height: 16, backgroundColor: colors.cardAccentBorder }} />
        </Box>
        <Button
          variant='contained'
          size='large'
          onClick={onButtonClick}
          sx={{
            backgroundColor: colors.headerBackground,
            color: colors.defaultText,
            px: { xs: 3, md: 5 },
            py: { xs: 1.5, md: 2 },
            fontSize: { xs: '0.9rem', md: '1.1rem' },
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            '&:hover': {
              backgroundColor: colors.headerBackground,
              transform: 'translateY(-2px)',
              boxShadow: `0 8px 16px -4px ${colors.cardAccentBorder}88`,
            },
            '&:focus-visible': {
              outline: `2px solid ${colors.resumeAccent}`,
              outlineOffset: '2px',
            },
          }}
        >
          {APP_BUTTON_TEXT}
        </Button>
      </Box>
    </Box>
  );
};

export default HelloWorldCard;
