import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const collectedOn = process.argv[2] || new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());
const output = join(root, '.local');
mkdirSync(output, { recursive: true });
const query = `query { viewer { login repositories(first:100, ownerAffiliations:[OWNER]) { nodes {
 name url description isPrivate isFork createdAt pushedAt primaryLanguage { name }
 languages(first:6) { nodes { name } }
 defaultBranchRef { name target { ... on Commit { history(first:4) { totalCount nodes { oid message committedDate author { name user { login } } url } } } } }
 readme: object(expression:"HEAD:README.md") { ... on Blob { text } }
} } } }`;
const result = JSON.parse(execFileSync('gh', ['api', 'graphql', '-f', `query=${query}`], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }));
if (result.errors) throw new Error(JSON.stringify(result.errors));
if (result.data.viewer.login !== 'yoon778') throw new Error('Unexpected GitHub account');
const repos = result.data.viewer.repositories.nodes;
writeFileSync(join(output, 'github-evidence.json'), JSON.stringify({ collectedOn, owner: 'yoon778', repositories: repos }, null, 2));
for (const repo of repos) {
  const history = repo.defaultBranchRef?.target?.history;
  const text = repo.readme?.text || '';
  const excerpt = text.split('\n').filter(line => !line.includes('data:')).slice(0, 26).join('\n');
  console.log(JSON.stringify({ name: repo.name, fork: repo.isFork, languages: repo.languages.nodes.map(x => x.name), commits: history?.totalCount ?? 0, recent: history?.nodes.map(c => ({ date: c.committedDate.slice(0, 10), message: c.message.split('\n')[0] })), readme: excerpt }));
}
for (const name of ['giteukhae.png', 'mal-sai.png']) {
  const asset = JSON.parse(execFileSync('gh', ['api', `repos/yoon778/yoon778/contents/assets/${name}`], { encoding: 'utf8', maxBuffer: 24 * 1024 * 1024 }));
  const content = Buffer.from(asset.content, 'base64');
  if (!content.length) throw new Error(`Empty GitHub asset: ${name}`);
  writeFileSync(join(root, 'dist', 'assets', name), content);
}
console.log(JSON.stringify({ repositories: repos.length, assets: 2, output }));
