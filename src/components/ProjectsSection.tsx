import React, { useMemo, useState } from 'react';
import {
  Box,
  Chip,
  CircularProgress,
  IconButton,
  InputAdornment,
  Link,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import { useNavigate } from 'react-router-dom';
import { CONTACT_GITHUB_URL } from '../constants';
import { useColorTheme } from '../context/ColorThemeContext';
import { useGitHubRepos, GitHubRepo } from '../hooks/useGitHubRepos';
import ProjectEntry from './ProjectEntry';

// Maps recognized GitHub topic slugs to a display label for AWS services used in a project.
// Topics are matched with a leading "aws-" stripped, so both "cdk" and "aws-cdk" resolve to CDK.
const AWS_SERVICE_TOPICS: Record<string, string> = {
  lambda: 'Lambda',
  dynamodb: 'DynamoDB',
  s3: 'S3',
  ec2: 'EC2',
  ecs: 'ECS',
  eks: 'EKS',
  fargate: 'Fargate',
  cloudfront: 'CloudFront',
  'api-gateway': 'API Gateway',
  apigateway: 'API Gateway',
  appsync: 'AppSync',
  amplify: 'Amplify',
  cognito: 'Cognito',
  cdk: 'CDK',
  cloudformation: 'CloudFormation',
  sqs: 'SQS',
  sns: 'SNS',
  'step-functions': 'Step Functions',
  stepfunctions: 'Step Functions',
  eventbridge: 'EventBridge',
  kinesis: 'Kinesis',
  glue: 'Glue',
  athena: 'Athena',
  redshift: 'Redshift',
  rds: 'RDS',
  route53: 'Route 53',
  elasticache: 'ElastiCache',
  codepipeline: 'CodePipeline',
  codebuild: 'CodeBuild',
  codedeploy: 'CodeDeploy',
  cloudwatch: 'CloudWatch',
  iam: 'IAM',
  kms: 'KMS',
  'secrets-manager': 'Secrets Manager',
  secretsmanager: 'Secrets Manager',
  ses: 'SES',
  waf: 'WAF',
  acm: 'ACM',
  ecr: 'ECR',
  sagemaker: 'SageMaker',
  opensearch: 'OpenSearch',
  elasticsearch: 'OpenSearch',
  msk: 'MSK',
  rekognition: 'Rekognition',
  textract: 'Textract',
  comprehend: 'Comprehend',
  polly: 'Polly',
  lex: 'Lex',
  cloudtrail: 'CloudTrail',
  'systems-manager': 'Systems Manager',
  ssm: 'Systems Manager',
  vpc: 'VPC',
  documentdb: 'DocumentDB',
  neptune: 'Neptune',
  timestream: 'Timestream',
  qldb: 'QLDB',
  appflow: 'AppFlow',
  codestar: 'CodeStar',
};

const getAwsServiceLabels = (repo: GitHubRepo): string[] => {
  const labels = new Set<string>();
  repo.topics.forEach((topic) => {
    const normalized = topic.toLowerCase().replace(/^aws-/, '');
    const label = AWS_SERVICE_TOPICS[normalized];
    if (label) {
      labels.add(label);
    }
  });
  return Array.from(labels);
};

const toggleSetMember = (set: Set<string>, value: string): Set<string> => {
  const next = new Set(set);
  if (next.has(value)) {
    next.delete(value);
  } else {
    next.add(value);
  }
  return next;
};

const ProjectsSection: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useColorTheme();
  const { repos, isLoading, error } = useGitHubRepos();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguages, setSelectedLanguages] = useState<Set<string>>(new Set());
  const [selectedAwsServices, setSelectedAwsServices] = useState<Set<string>>(new Set());

  const toggleLanguage = (language: string) => {
    setSelectedLanguages((prev) => toggleSetMember(prev, language));
  };

  const toggleAwsService = (service: string) => {
    setSelectedAwsServices((prev) => toggleSetMember(prev, service));
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedLanguages(new Set());
    setSelectedAwsServices(new Set());
  };

  const availableLanguages = useMemo(() => {
    const languages = new Set<string>();
    repos.forEach((repo) => {
      if (repo.language) {
        languages.add(repo.language);
      }
    });
    return Array.from(languages).sort((a, b) => a.localeCompare(b));
  }, [repos]);

  const availableAwsServices = useMemo(() => {
    const services = new Set<string>();
    repos.forEach((repo) => {
      getAwsServiceLabels(repo).forEach((label) => services.add(label));
    });
    return Array.from(services).sort((a, b) => a.localeCompare(b));
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return repos.filter((repo) => {
      if (selectedLanguages.size > 0 && (!repo.language || !selectedLanguages.has(repo.language))) {
        return false;
      }
      if (selectedAwsServices.size > 0) {
        const repoServices = getAwsServiceLabels(repo);
        if (!repoServices.some((label) => selectedAwsServices.has(label))) {
          return false;
        }
      }
      if (!query) {
        return true;
      }
      const haystack = [repo.name, repo.description ?? '', repo.language ?? '', ...repo.topics]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [repos, searchQuery, selectedLanguages, selectedAwsServices]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedLanguages.size > 0 || selectedAwsServices.size > 0;

  const renderFilterChip = (label: string, isSelected: boolean, onClick: () => void) => (
    <Chip
      key={label}
      label={label}
      size='small'
      onClick={onClick}
      variant={isSelected ? 'filled' : 'outlined'}
      sx={{
        cursor: 'pointer',
        fontSize: '0.72rem',
        borderColor: `${colors.cardAccentBorder}88`,
        backgroundColor: isSelected ? colors.cardAccentBorder : 'transparent',
        color: isSelected ? colors.paperBackground : colors.defaultText,
        '&:hover': {
          backgroundColor: isSelected ? colors.cardAccentBorder : `${colors.cardAccentBorder}22`,
        },
      }}
    />
  );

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

      {!isLoading && !error && repos.length > 0 && (
        <Paper
          elevation={3}
          sx={{
            padding: { xs: 3, sm: 4 },
            borderRadius: 2,
            backgroundColor: colors.paperBackground,
            borderTop: `4px solid ${colors.cardAccentBorder}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          <TextField
            fullWidth
            size='small'
            placeholder='Search by name, description, or topic...'
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <SearchIcon sx={{ color: colors.cardAccentBorder, fontSize: '1.2rem' }} />
                </InputAdornment>
              ),
              endAdornment: searchQuery && (
                <InputAdornment position='end'>
                  <IconButton
                    size='small'
                    aria-label='Clear search'
                    onClick={() => setSearchQuery('')}
                  >
                    <ClearIcon sx={{ fontSize: '1rem', color: colors.defaultText }} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                color: colors.defaultText,
                '& fieldset': { borderColor: `${colors.cardAccentBorder}66` },
                '&:hover fieldset': { borderColor: colors.cardAccentBorder },
                '&.Mui-focused fieldset': { borderColor: colors.cardAccentBorder },
              },
              '& .MuiInputBase-input::placeholder': {
                color: colors.defaultText,
                opacity: 0.6,
              },
            }}
          />

          {availableLanguages.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <Typography
                variant='caption'
                sx={{ color: colors.defaultText, opacity: 0.7, mr: 0.5 }}
              >
                Filter by language:
              </Typography>
              {availableLanguages.map((language) =>
                renderFilterChip(language, selectedLanguages.has(language), () =>
                  toggleLanguage(language)
                )
              )}
            </Box>
          )}

          {availableAwsServices.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <Typography
                variant='caption'
                sx={{ color: colors.defaultText, opacity: 0.7, mr: 0.5 }}
              >
                Filter by AWS service:
              </Typography>
              {availableAwsServices.map((service) =>
                renderFilterChip(service, selectedAwsServices.has(service), () =>
                  toggleAwsService(service)
                )
              )}
            </Box>
          )}

          {hasActiveFilters && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Chip
                label='Clear filters'
                size='small'
                onClick={clearFilters}
                sx={{
                  fontSize: '0.72rem',
                  backgroundColor: 'transparent',
                  color: colors.linkColor,
                  border: `1px solid ${colors.cardAccentBorder}55`,
                  cursor: 'pointer',
                }}
              />
            </Box>
          )}
        </Paper>
      )}

      {!isLoading && !error && repos.length > 0 && filteredRepos.length === 0 && (
        <Paper
          elevation={3}
          sx={{
            padding: { xs: 4, sm: 6 },
            borderRadius: 2,
            backgroundColor: colors.paperBackground,
          }}
        >
          <Typography variant='body2' sx={{ color: colors.defaultText }}>
            No projects match your search. Try a different keyword or{' '}
            <Link
              component='button'
              onClick={clearFilters}
              sx={{ color: colors.linkColor, verticalAlign: 'baseline', cursor: 'pointer' }}
            >
              clear filters
            </Link>
            .
          </Typography>
        </Paper>
      )}

      {!isLoading && !error && filteredRepos.length > 0 && (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {filteredRepos.map((repo) => (
            <ProjectEntry key={repo.id} repo={repo} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default ProjectsSection;
