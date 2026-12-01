import { useEffect, useState } from 'react';
import { CONTACT_GITHUB_URL } from '../constants';

export const GITHUB_USERNAME = CONTACT_GITHUB_URL.replace(/\/$/, '').split('/').pop();
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&type=public`;

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  pushedAt: string;
  language: string | null;
  topics: string[];
  ogImageUrl: string;
  homepage: string | null;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  pushed_at: string;
  fork: boolean;
  language: string | null;
  topics?: string[];
  homepage: string | null;
}

export const useGitHubRepos = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchRepos = async () => {
      try {
        const response = await fetch(GITHUB_API_URL);
        if (!response.ok) {
          throw new Error(`GitHub API responded with ${response.status}`);
        }
        const data: RawGitHubRepo[] = await response.json();
        const mapped = data
          .filter((repo) => !repo.fork)
          .map((repo) => ({
            id: repo.id,
            name: repo.name,
            description: repo.description,
            htmlUrl: repo.html_url,
            pushedAt: repo.pushed_at,
            language: repo.language,
            topics: repo.topics ?? [],
            ogImageUrl: `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${repo.name}`,
            homepage: repo.homepage?.trim() || null,
          }))
          .sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime());

        if (isMounted) {
          setRepos(mapped);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Failed to load GitHub projects.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchRepos();

    return () => {
      isMounted = false;
    };
  }, []);

  return { repos, isLoading, error };
};
