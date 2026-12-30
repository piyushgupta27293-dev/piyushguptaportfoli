import { useCallback, useEffect, useState } from 'react';
import fallbackStats from '../data/codingStats.json';

const CACHE_KEY = 'pg_coding_stats_cache_v1';
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

async function fetchWithTimeout(url, timeoutMs = 6000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(id);
  }
}

async function fetchGitHubStats(username) {
  try {
    const data = await fetchWithTimeout(`https://api.github.com/users/${username}`);
    if (data && typeof data.public_repos === 'number') {
      return {
        username,
        publicRepos: data.public_repos ?? 0,
        followers: data.followers ?? 0,
      };
    }
  } catch {
    // Fall back to cached/static data
  }
  return null;
}

async function fetchLeetCodeStats(username) {
  try {
    const data = await fetchWithTimeout(
      `https://leetcode-stats-api.herokuapp.com/${username}`
    );
    if (data && data.status === 'success') {
      return {
        username,
        totalSolved: data.totalSolved ?? 0,
        easySolved: data.easySolved ?? 0,
        mediumSolved: data.mediumSolved ?? 0,
        hardSolved: data.hardSolved ?? 0,
        ranking: data.ranking ?? null,
      };
    }
  } catch {
    // Try secondary endpoint
  }

  try {
    const data = await fetchWithTimeout(
      `https://alfa-leetcode-api.onrender.com/${username}/solved`
    );
    if (data && typeof data.solvedProblem === 'number') {
      return {
        username,
        totalSolved: data.solvedProblem ?? 0,
        easySolved: data.easySolved ?? 0,
        mediumSolved: data.mediumSolved ?? 0,
        hardSolved: data.hardSolved ?? 0,
        ranking: null,
      };
    }
  } catch {
    // Fall back to cached/static data
  }

  return null;
}

async function fetchGfgStats(username) {
  try {
    const data = await fetchWithTimeout(
      `https://geeks-for-geeks-stats-api.vercel.app/?raw=true&userName=${username}`
    );
    if (data && (typeof data.totalProblemsSolved === 'number' || typeof data.codingScore === 'number')) {
      return {
        username,
        codingScore: data.codingScore ?? 0,
        totalSolved: data.totalProblemsSolved ?? 0,
        basic: data.Basic ?? 0,
        easy: data.Easy ?? 0,
        medium: data.Medium ?? 0,
        hard: data.Hard ?? 0,
        potdStreak: data.currentStreak ?? 0,
      };
    }
  } catch {
    // Try secondary endpoint
  }

  try {
    const data = await fetchWithTimeout(`https://gfg-stats.tashif.codes/${username}`);
    if (data && (typeof data.totalProblemsSolved === 'number' || typeof data.codingScore === 'number')) {
      return {
        username,
        codingScore: data.codingScore ?? 0,
        totalSolved: data.totalProblemsSolved ?? 0,
        basic: data.Basic ?? 0,
        easy: data.Easy ?? 0,
        medium: data.Medium ?? 0,
        hard: data.Hard ?? 0,
        potdStreak: data.currentStreak ?? 0,
      };
    }
  } catch {
    // Fall back to cached/static data
  }

  return null;
}

export function useCodingStats() {
  const [stats, setStats] = useState(() => {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.data) return parsed.data;
      }
    } catch {
      // Ignore storage errors
    }
    return fallbackStats;
  });

  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const [gh, lc, gfg] = await Promise.all([
        fetchGitHubStats(fallbackStats.github.username),
        fetchLeetCodeStats(fallbackStats.leetcode.username),
        fetchGfgStats(fallbackStats.geeksforgeeks.username),
      ]);

      setStats((prev) => {
        const next = {
          lastUpdated: new Date().toISOString(),
          github: gh || prev.github,
          leetcode: lc || prev.leetcode,
          geeksforgeeks: gfg || prev.geeksforgeeks,
        };
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), data: next })
          );
        } catch {
          // Ignore storage errors
        }
        return next;
      });
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.timestamp && Date.now() - parsed.timestamp < ONE_DAY_MS) {
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }
    refresh();
  }, [refresh]);

  return { stats, isRefreshing, refresh };
}
