import React, { useState } from 'react';
import { Box, Divider, Paper, Typography } from '@mui/material';
import { VALUE_ADD_BULLETS, WorkExperienceEntry } from '../constants';
import { useColorTheme } from '../context/ColorThemeContext';
import { shuffleArray } from '../utils/shuffleArray';
import ResumeValueAddDivider from './ResumeValueAddDivider';

const YEAR_LABEL_FONT_SIZE = '0.7rem';
const BULLETS_PER_PAGE = 4;
const MAX_VALUE_ADD_BULLETS = 20;

interface Props {
  entry: WorkExperienceEntry;
}

const ResumeExperienceEntry: React.FC<Props> = ({ entry }) => {
  const { colors } = useColorTheme();
  const [shuffledOwnBullets] = useState(() => shuffleArray(entry.bullets));
  const [shuffledValueAddBullets] = useState(() =>
    shuffleArray(VALUE_ADD_BULLETS).slice(0, MAX_VALUE_ADD_BULLETS)
  );
  const ownCount = shuffledOwnBullets.length;
  const initialVisibleCount = Math.min(BULLETS_PER_PAGE, ownCount);
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);

  const allBullets = [...shuffledOwnBullets, ...shuffledValueAddBullets];
  const visibleBullets = allBullets.slice(0, visibleCount);
  const hasMore = visibleCount < allBullets.length;

  const handleShowMore = (e: React.MouseEvent) => {
    e.stopPropagation();
    setVisibleCount((count) => {
      if (count < ownCount) {
        return Math.min(count + BULLETS_PER_PAGE, ownCount);
      }
      return Math.min(count + BULLETS_PER_PAGE, allBullets.length);
    });
  };

  const handleExpandOwnBullets = () => {
    setVisibleCount((count) => Math.max(count, ownCount));
  };

  return (
    <Paper
      elevation={3}
      onClick={handleExpandOwnBullets}
      sx={{
        padding: 0,
        borderRadius: 2,
        backgroundColor: colors.paperBackground,
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      <Box sx={{ display: 'flex' }}>
        {/* Vertical year bar */}
        <Box
          sx={{
            width: 44,
            flexShrink: 0,
            backgroundColor: colors.cardAccentBorder,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            pt: 2,
          }}
        >
          <Typography
            sx={{
              writingMode: 'vertical-lr',
              color: colors.paperBackground,
              fontWeight: 700,
              fontSize: YEAR_LABEL_FONT_SIZE,
              letterSpacing: '0.12em',
              userSelect: 'none',
            }}
          >
            {entry.years}
          </Typography>
        </Box>

        {/* Content */}
        <Box sx={{ padding: { xs: 4, sm: 6 }, flex: 1, minWidth: 0 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: 1,
            }}
          >
            <Typography
              variant='h5'
              component='h2'
              sx={{ color: colors.resumeHeadingText, fontWeight: 700 }}
            >
              {entry.company}
            </Typography>
            <Typography variant='body2' sx={{ color: colors.resumeMutedText }}>
              {entry.location}
            </Typography>
          </Box>

          <Typography
            variant='subtitle1'
            sx={{ color: colors.resumeSubheadingText, fontWeight: 600, mt: 0.25 }}
          >
            {entry.title}
          </Typography>

          <Divider sx={{ my: 2, borderColor: colors.resumeAccent }} />

          <Box component='ul' sx={{ m: 0, pl: 2.5 }}>
            {visibleBullets.map((bullet, i) => (
              <React.Fragment key={i}>
                {ownCount > 0 && i === ownCount && <ResumeValueAddDivider />}
                <Typography
                  component='li'
                  variant='body2'
                  sx={{
                    color: colors.resumeBodyText,
                    lineHeight: 1.8,
                    mb: i < visibleBullets.length - 1 ? 1 : 0,
                  }}
                >
                  {bullet}
                </Typography>
              </React.Fragment>
            ))}
          </Box>

          {hasMore && (
            <Typography
              component='button'
              type='button'
              onClick={handleShowMore}
              sx={{
                display: 'block',
                mt: 1.5,
                p: 0,
                border: 'none',
                background: 'none',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: colors.resumeAccent,
                cursor: 'pointer',
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              {visibleCount >= ownCount ? 'show additional highlights...' : 'show more...'}
            </Typography>
          )}
        </Box>
      </Box>
    </Paper>
  );
};

export default ResumeExperienceEntry;
