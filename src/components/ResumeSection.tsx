import React, { useState } from 'react';
import { Box, Divider, Paper, Typography } from '@mui/material';
import {
  DISPLAY_NAME,
  PROFESSIONAL_SUMMARY,
  RESUME_AVAILABILITY,
  RESUME_HEADLINE,
  RESUME_TAGLINE,
  WORK_EXPERIENCE,
} from '../constants';
import { useColorTheme } from '../context/ColorThemeContext';
import { ExpandAllCommand } from '../hooks/useTypewriterEffect';
import ResumeSidebar from './ResumeSidebar';
import ExpandableSummaryItem from './ExpandableSummaryItem';
import ResumeExperienceEntry from './ResumeExperienceEntry';

const ResumeSection: React.FC = () => {
  const { colors } = useColorTheme();
  const [expandAllCommand, setExpandAllCommand] = useState<ExpandAllCommand>({
    open: false,
    version: 0,
  });

  const handleToggleAll = () => {
    setExpandAllCommand((prev) => ({ open: !prev.open, version: prev.version + 1 }));
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        gap: 3,
        width: '100%',
        maxWidth: 1100,
        alignItems: 'flex-start',
      }}
    >
      <Box sx={{ order: { xs: 2, md: 1 }, width: { xs: '100%', md: 'auto' } }}>
        <ResumeSidebar />
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          flexGrow: 1,
          minWidth: 0,
          order: { xs: 1, md: 2 },
        }}
      >
        <Paper
          elevation={3}
          onClick={handleToggleAll}
          sx={{
            padding: { xs: 4, sm: 6 },
            borderRadius: 2,
            backgroundColor: colors.paperBackground,
            borderTop: `4px solid ${colors.cardAccentBorder}`,
            cursor: 'pointer',
          }}
        >
          <Typography
            variant='h4'
            component='h1'
            sx={{ color: colors.resumeHeadingText, fontWeight: 700 }}
          >
            {DISPLAY_NAME}
          </Typography>

          <Typography
            variant='subtitle1'
            sx={{ color: colors.resumeSubheadingText, fontWeight: 600, mt: 0.5 }}
          >
            {RESUME_HEADLINE}
          </Typography>

          <Typography variant='body2' sx={{ color: colors.resumeSubheadingText, mt: 0.5 }}>
            {RESUME_AVAILABILITY}
          </Typography>

          <Divider sx={{ my: 2, borderColor: colors.resumeAccent }} />

          <Box
            sx={{
              borderLeft: `3px solid ${colors.resumeAccent}`,
              pl: 2,
            }}
          >
            <Typography
              variant='body1'
              sx={{ color: colors.resumeBodyText, fontStyle: 'italic', lineHeight: 1.8 }}
            >
              {RESUME_TAGLINE}
            </Typography>
          </Box>

          <Divider sx={{ my: 2, borderColor: colors.resumeAccent }} />

          <Typography
            variant='h6'
            sx={{ color: colors.resumeHeadingText, fontWeight: 700, mb: 1.5 }}
          >
            Professional Summary
          </Typography>

          <Box component='ul' sx={{ m: 0, pl: 0, listStyle: 'none' }}>
            {PROFESSIONAL_SUMMARY.map(({ heading, body }, i) => (
              <ExpandableSummaryItem
                key={i}
                heading={heading}
                body={body}
                isLast={i === PROFESSIONAL_SUMMARY.length - 1}
                expandAllCommand={expandAllCommand}
              />
            ))}
          </Box>
        </Paper>

        {WORK_EXPERIENCE.map((entry, i) => (
          <ResumeExperienceEntry key={i} entry={entry} />
        ))}
      </Box>
    </Box>
  );
};

export default ResumeSection;
