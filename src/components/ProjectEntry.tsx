import React, { useState } from 'react';
import { Box, Chip, Paper, Typography } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { GitHubRepo } from '../hooks/useGitHubRepos';
import { useColorTheme } from '../context/ColorThemeContext';

const MAX_TOPIC_CHIPS = 3;

interface Props {
  repo: GitHubRepo;
}

const formatDateLabel = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

const ProjectEntry: React.FC<Props> = ({ repo }) => {
  const { colors } = useColorTheme();
  const [imageFailed, setImageFailed] = useState(false);

  const chipLabels = [
    ...(repo.language ? [repo.language] : []),
    ...repo.topics.slice(0, MAX_TOPIC_CHIPS),
  ];

  return (
    <Paper
      elevation={3}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRadius: 2,
        overflow: 'hidden',
        backgroundColor: colors.paperBackground,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 24px -8px ${colors.cardAccentBorder}66`,
        },
      }}
    >
      {!imageFailed && (
        <Box
          component='a'
          href={repo.htmlUrl}
          target='_blank'
          rel='noopener noreferrer'
          sx={{ display: 'block' }}
        >
          <Box
            component='img'
            src={repo.ogImageUrl}
            alt=''
            loading='lazy'
            onError={() => setImageFailed(true)}
            sx={{
              width: '100%',
              aspectRatio: '1200 / 600',
              objectFit: 'cover',
              display: 'block',
              borderBottom: `3px solid ${colors.cardAccentBorder}`,
            }}
          />
        </Box>
      )}

      <Box
        sx={{
          padding: { xs: 3, sm: 3.5 },
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
        }}
      >
        <Typography
          component='a'
          href={repo.htmlUrl}
          target='_blank'
          rel='noopener noreferrer'
          variant='h6'
          sx={{
            color: colors.cardHeadingText,
            fontWeight: 700,
            textDecoration: 'none',
            display: 'inline-block',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          {repo.name}
        </Typography>

        <Typography
          variant='body2'
          sx={{
            color: colors.defaultText,
            lineHeight: 1.7,
            mt: 1,
            mb: repo.homepage ? 1.5 : 2,
            flexGrow: 1,
            display: '-webkit-box',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: 3,
            overflow: 'hidden',
          }}
        >
          {repo.description || 'No description provided.'}
        </Typography>

        {repo.homepage && (
          <Box
            component='a'
            href={repo.homepage}
            target='_blank'
            rel='noopener noreferrer'
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              mb: 2,
              color: colors.linkColor,
              fontSize: '0.8rem',
              fontWeight: 600,
              textDecoration: 'none',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            <OpenInNewIcon sx={{ fontSize: '0.95rem' }} />
            Visit Live Site
          </Box>
        )}

        {chipLabels.length > 0 && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
            {chipLabels.map((label) => (
              <Chip
                key={label}
                label={label}
                size='small'
                sx={{
                  height: 20,
                  fontSize: '0.68rem',
                  backgroundColor: `${colors.cardAccentBorder}22`,
                  color: colors.defaultText,
                  border: `1px solid ${colors.cardAccentBorder}55`,
                  borderRadius: '4px',
                  '& .MuiChip-label': { px: 0.75 },
                }}
              />
            ))}
          </Box>
        )}

        <Box
          component='a'
          href={repo.htmlUrl}
          target='_blank'
          rel='noopener noreferrer'
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mt: 'auto',
            textDecoration: 'none',
            '&:hover .project-github-icon': {
              color: colors.cardHeadingText,
            },
          }}
        >
          <Typography variant='caption' sx={{ color: colors.defaultText, opacity: 0.65 }}>
            Updated {formatDateLabel(repo.pushedAt)}
          </Typography>
          <GitHubIcon
            className='project-github-icon'
            sx={{ fontSize: '1.1rem', color: colors.linkColor, transition: 'color 0.2s ease' }}
          />
        </Box>
      </Box>
    </Paper>
  );
};

export default ProjectEntry;
