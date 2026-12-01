import React from 'react';
import { Box, CircularProgress, Link, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { CONTACT_GITHUB_URL } from '../constants';
import { useColorTheme } from '../context/ColorThemeContext';
import { GITHUB_USERNAME, useGitHubRepos } from '../hooks/useGitHubRepos';
import ProjectEntry from './ProjectEntry';

// Fixed (not theme-reactive) since the chart service always renders on a white canvas.
const CONTRIBUTION_GRAPH_COLOR = '15202B';

const ProjectsSection: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useColorTheme();
  const { repos, isLoading, error } = useGitHubRepos();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        width: '100%',
        maxWidth: 1100,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: { xs: 4, sm: 6 },
          borderRadius: 2,
          backgroundColor: colors.paperBackground,
          borderTop: `4px solid ${colors.cardAccentBorder}`,
        }}
      >
        <Typography
          variant='h4'
          component='h1'
          sx={{ color: colors.cardHeadingText, fontWeight: 700 }}
        >
          Projects
        </Typography>
        <Typography variant='body1' sx={{ color: colors.defaultText, mt: 1, lineHeight: 1.8 }}>
          A look at my public work on{' '}
          <Box
            component='a'
            href={CONTACT_GITHUB_URL}
            target='_blank'
            rel='noopener noreferrer'
            sx={{
              color: colors.linkColor,
              textDecoration: 'none',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            GitHub
          </Box>
          , sorted by the most recently active.
        </Typography>

        <Typography
          variant='body2'
          sx={{
            color: colors.defaultText,
            opacity: 0.75,
            fontStyle: 'italic',
            mt: 1.5,
            lineHeight: 1.7,
            borderLeft: `3px solid ${colors.cardAccentBorder}`,
            pl: 1.5,
          }}
        >
          Note: this only reflects my public repositories. I also have a number of private
          work-in-progress projects and internal tools — I'm happy to walk through those directly if
          you{' '}
          <Link
            component='button'
            onClick={() => navigate('/contact')}
            sx={{
              color: colors.linkColor,
              fontStyle: 'italic',
              verticalAlign: 'baseline',
              cursor: 'pointer',
            }}
          >
            reach out
          </Link>
          .
        </Typography>
      </Paper>

      <Paper
        elevation={3}
        sx={{
          padding: { xs: 3, sm: 4 },
          borderRadius: 2,
          backgroundColor: '#fff',
          overflow: 'hidden',
        }}
      >
        <Box
          component='img'
          src={`https://ghchart.rshah.org/${CONTRIBUTION_GRAPH_COLOR}/${GITHUB_USERNAME}`}
          alt={`${GITHUB_USERNAME}'s GitHub contribution graph`}
          loading='lazy'
          sx={{ display: 'block', width: '100%', height: 'auto', margin: '0 auto' }}
        />
      </Paper>

      {isLoading && (
        <Paper
          elevation={3}
          sx={{
            padding: { xs: 4, sm: 6 },
            borderRadius: 2,
            backgroundColor: colors.paperBackground,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <CircularProgress sx={{ color: colors.cardAccentBorder }} />
        </Paper>
      )}

      {error && (
        <Paper
          elevation={3}
          sx={{
            padding: { xs: 4, sm: 6 },
            borderRadius: 2,
            backgroundColor: colors.paperBackground,
          }}
        >
          <Typography variant='body2' sx={{ color: colors.defaultText }}>
            Couldn&apos;t load projects from GitHub right now. Please check back later.
          </Typography>
        </Paper>
      )}

      {!isLoading && !error && (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {repos.map((repo) => (
            <ProjectEntry key={repo.id} repo={repo} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default ProjectsSection;
