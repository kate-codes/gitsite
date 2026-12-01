import React from 'react';
import { Box, Typography } from '@mui/material';
import { useColorTheme } from '../context/ColorThemeContext';

const ResumeValueAddDivider: React.FC = () => {
  const { colors } = useColorTheme();

  const shimmerLineSx = {
    flex: 1,
    height: '1px',
    backgroundImage: `linear-gradient(90deg, transparent, ${colors.resumeAccent}, transparent)`,
    backgroundSize: '200% 100%',
    animation:
      'resumeDividerGrow 0.6s ease-out forwards, resumeDividerShimmer 3.5s ease-in-out 0.6s infinite',
    '@keyframes resumeDividerGrow': {
      from: { transform: 'scaleX(0)' },
      to: { transform: 'scaleX(1)' },
    },
    '@keyframes resumeDividerShimmer': {
      '0%': { backgroundPosition: '200% 0' },
      '100%': { backgroundPosition: '-200% 0' },
    },
  };

  return (
    <Box
      component='li'
      sx={{
        listStyle: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        my: 2,
      }}
    >
      <Box sx={[shimmerLineSx, { transformOrigin: 'right' }]} />
      <Typography
        variant='caption'
        sx={{
          color: colors.resumeAccent,
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          fontSize: '0.65rem',
          whiteSpace: 'nowrap',
          opacity: 0,
          animation: 'resumeDividerFadeIn 0.5s ease-out 0.3s forwards',
          '@keyframes resumeDividerFadeIn': {
            to: { opacity: 1 },
          },
        }}
      >
        ✦ Additional Highlights ✦
      </Typography>
      <Box sx={[shimmerLineSx, { transformOrigin: 'left' }]} />
    </Box>
  );
};

export default ResumeValueAddDivider;
