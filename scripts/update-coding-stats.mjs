import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const STATS_PATH = resolve(process.cwd(), 'src/data/codingStats.json');

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const current = JSON.parse(readFileSync(STATS_PATH, 'utf8'));
  const ghUser = current.github?.username || 'piyushgupta27293-dev';
  const lcUser = current.leetcode.username;
  const gfgUser = current.geeksforgeeks.username;

  let nextGitHub = current.github || { username: ghUser, publicRepos: 5, followers: 0 };
  let nextLeetCode = current.leetcode;
  let nextGfg = current.geeksforgeeks;

  try {
    const gh = await fetchJson(`https://api.github.com/users/${ghUser}`);
    if (typeof gh?.public_repos === 'number') {
      nextGitHub = {
        username: ghUser,
        publicRepos: gh.public_repos ?? nextGitHub.publicRepos,
        followers: gh.followers ?? nextGitHub.followers,
      };
    }
  } catch (err) {
    console.warn('GitHub fetch skipped:', err.message);
  }

  try {
    const lc = await fetchJson(`https://leetcode-stats-api.herokuapp.com/${lcUser}`);
    if (lc?.status === 'success') {
      nextLeetCode = {
        username: lcUser,
        totalSolved: lc.totalSolved ?? current.leetcode.totalSolved,
        easySolved: lc.easySolved ?? current.leetcode.easySolved,
        mediumSolved: lc.mediumSolved ?? current.leetcode.mediumSolved,
        hardSolved: lc.hardSolved ?? current.leetcode.hardSolved,
        ranking: lc.ranking ?? current.leetcode.ranking,
      };
    }
  } catch (err) {
    console.warn('LeetCode fetch skipped:', err.message);
  }

  try {
    const gfg = await fetchJson(
      `https://geeks-for-geeks-stats-api.vercel.app/?raw=true&userName=${gfgUser}`
    );
    if (typeof gfg?.totalProblemsSolved === 'number' || typeof gfg?.codingScore === 'number') {
      nextGfg = {
        username: gfgUser,
        codingScore: gfg.codingScore ?? current.geeksforgeeks.codingScore,
        totalSolved: gfg.totalProblemsSolved ?? current.geeksforgeeks.totalSolved,
        basic: gfg.Basic ?? current.geeksforgeeks.basic,
        easy: gfg.Easy ?? current.geeksforgeeks.easy,
        medium: gfg.Medium ?? current.geeksforgeeks.medium,
        hard: gfg.Hard ?? current.geeksforgeeks.hard,
        potdStreak: gfg.currentStreak ?? current.geeksforgeeks.potdStreak,
      };
    }
  } catch (err) {
    console.warn('GeeksforGeeks fetch skipped:', err.message);
  }

  const updated = {
    lastUpdated: new Date().toISOString(),
    github: nextGitHub,
    leetcode: nextLeetCode,
    geeksforgeeks: nextGfg,
  };

  writeFileSync(STATS_PATH, `${JSON.stringify(updated, null, 2)}\n`, 'utf8');
  console.log('Updated codingStats.json successfully.');
}

main();
