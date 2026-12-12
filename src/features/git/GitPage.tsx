import type { ReactNode } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Cloud,
  FolderGit2,
  GitBranch,
  GitCommitHorizontal,
  GitPullRequest,
  LifeBuoy,
  ShieldCheck,
  Sparkles,
  Terminal,
  Undo2,
  Workflow,
  Wrench,
} from 'lucide-react';
import { Badge, type BadgeTone } from '@/components/ui/Badge';
import { Card, CardBody } from '@/components/ui/Card';
import { buttonVariants } from '@/components/ui/Button';
import { CodeBlock } from '@/components/markdown/CodeBlock';
import { Markdown } from '@/components/markdown/Markdown';
import { Reveal } from '@/components/animations/Reveal';
import { cn } from '@/lib/utils';

const sectionLinks = [
  { id: 'mental-model', label: 'Mental model', Icon: Workflow },
  { id: 'setup', label: 'Setup', Icon: Terminal },
  { id: 'start-repo', label: 'Start a repo', Icon: FolderGit2 },
  { id: 'daily-workflow', label: 'Daily workflow', Icon: GitCommitHorizontal },
  { id: 'branches', label: 'Branches', Icon: GitBranch },
  { id: 'github', label: 'GitHub', Icon: GitPullRequest },
  { id: 'undo', label: 'Undo', Icon: Undo2 },
  { id: 'troubleshooting', label: 'Troubleshooting', Icon: LifeBuoy },
  { id: 'cheat-sheet', label: 'Cheat sheet', Icon: BookOpen },
  { id: 'team-rules', label: 'Team rules', Icon: ShieldCheck },
] as const;

const places: { name: string; detail: string; command: string; tone: BadgeTone }[] = [
  {
    name: 'Working directory',
    detail: 'The files you are editing right now.',
    command: 'git status',
    tone: 'brand',
  },
  {
    name: 'Staging area',
    detail: 'Exactly what the next commit will contain.',
    command: 'git add -p',
    tone: 'accent',
  },
  {
    name: 'Local repository',
    detail: 'Your committed history on this machine.',
    command: 'git commit',
    tone: 'success',
  },
  {
    name: 'Remote',
    detail: 'The shared copy hosted on GitHub.',
    command: 'git push',
    tone: 'warning',
  },
];

const placeTone: Record<BadgeTone, string> = {
  brand: 'border-brand-500/30 bg-brand-500/5 text-brand-600 dark:text-brand-300',
  accent: 'border-accent-500/30 bg-accent-500/5 text-accent-600 dark:text-accent-300',
  success: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-600 dark:text-emerald-300',
  warning: 'border-amber-500/30 bg-amber-500/5 text-amber-600 dark:text-amber-300',
  danger: 'border-rose-500/30 bg-rose-500/5 text-rose-600 dark:text-rose-300',
  neutral: 'border-slate-200 bg-slate-50 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300',
};

const setupIdentity = `git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global --list`;

const setupAuth = `# GitHub CLI is the shortest path
gh auth login

# Or use SSH instead of HTTPS
ssh-keygen -t ed25519 -C "you@example.com"`;

const newRepoCommands = `mkdir my-project
cd my-project
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main`;

const cloneCommands = `git clone https://github.com/OWNER/REPO.git
cd REPO
git switch -c feature/my-change`;

const gitignoreSample = `node_modules/
dist/
.env
.DS_Store`;

const troubleshooting = [
  {
    title: 'Push rejected (non-fast-forward)',
    symptom: 'The remote has commits your local branch does not have.',
    code: `git fetch origin
git pull --rebase origin main
git push`,
  },
  {
    title: 'Detached HEAD',
    symptom: 'You checked out a commit instead of a branch.',
    code: `git switch -c rescue-work
# or discard it and return:
git switch main`,
  },
  {
    title: 'Unrelated histories',
    symptom: 'Git refuses to merge two repositories that share no history.',
    code: `git pull --allow-unrelated-histories origin main`,
  },
  {
    title: 'Stuck in a conflict',
    symptom: 'You want to cancel the operation and start again.',
    code: `git merge --abort
git rebase --abort
git cherry-pick --abort`,
  },
  {
    title: 'Committed on the wrong branch',
    symptom: 'The commit exists, but it landed on the wrong branch.',
    code: `git switch correct-branch
git cherry-pick <sha>
git switch wrong-branch
git reset --hard HEAD~1`,
  },
  {
    title: 'Every file looks modified',
    symptom: 'Line endings changed after checkout, often on Windows.',
    code: `# Windows
git config --global core.autocrlf true
# macOS / Linux
git config --global core.autocrlf input`,
  },
] as const;

const dailyCommands = `git status
git diff
git add -p
git commit -m "Describe the change"
git log --oneline --graph --decorate -10
git push -u origin HEAD`;

const branchCommands = `git switch -c feature/git-guide
# make changes and commit them
git switch main
git pull --ff-only
git merge --no-ff feature/git-guide
git branch -d feature/git-guide`;

const conflictCommands = `git status
# open each conflicted file and resolve the <<<<<<< markers
git add <resolved-file>
git commit

# Changed your mind?
git merge --abort`;

const rebaseCommands = `git fetch origin
git rebase origin/main
# resolve conflicts if they appear, then:
git rebase --continue
git push --force-with-lease`;

const githubCommands = `git remote -v
git fetch origin
git pull --ff-only
git push -u origin feature/git-guide
gh pr create --fill
gh pr view --web`;

const forkCommands = `git remote add upstream https://github.com/OWNER/REPO.git
git fetch upstream
git switch main
git merge --ff-only upstream/main`;

const recoveryCommands = `git stash push -m "wip: git guide"
git stash list
git stash pop

# Find a commit that seems to have vanished
git reflog`;

const cheatSheets = [
  {
    title: 'Start & clone',
    Icon: FolderGit2,
    code: `git init
git clone <url>
git remote add origin <url>
git push -u origin main`,
  },
  {
    title: 'Inspect',
    Icon: BookOpen,
    code: `git status
git diff
git diff --staged
git log --oneline --graph --decorate -10`,
  },
  {
    title: 'Stage & commit',
    Icon: GitCommitHorizontal,
    code: `git add -p
git commit -m "Describe the change"
git commit --amend
git show --stat HEAD`,
  },
  {
    title: 'Sync',
    Icon: Cloud,
    code: `git fetch origin
git pull --ff-only
git push -u origin HEAD
git remote -v`,
  },
  {
    title: 'Branch',
    Icon: GitBranch,
    code: `git switch -c feature/name
git switch main
git merge --no-ff feature/name
git branch -d feature/name`,
  },
] as const;

const teamRules = [
  'Pull before you push, especially on shared branches.',
  'Keep commits small and focused on one logical change.',
  'Write imperative commit messages: “Add validation”, not “Added validation”.',
  'Never commit secrets, tokens, or local .env files.',
  'Do not rewrite history that other people have already pulled.',
  'Review your own diff before opening a pull request.',
];

interface GuideSectionProps {
  id: string;
  title: string;
  subtitle: string;
  Icon: typeof GitBranch;
  children: ReactNode;
}

function GuideSection({ id, title, subtitle, Icon, children }: GuideSectionProps) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

export function GitPage() {
  return (
    <div className="space-y-8">
      <header className="overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-brand-500/10 via-transparent to-emerald-500/10 p-6 sm:p-8 dark:border-white/10">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Badge tone="brand" className="mb-3">
              <GitBranch className="h-3.5 w-3.5" /> Version control guide
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Git &amp; GitHub, <span className="text-gradient">practically</span>
            </h1>
            <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
              From your first commit to a reviewed pull request: the mental model, the commands,
              and the safety habits that matter. Keep this page open while you work.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="#daily-workflow"
                className={buttonVariants({ variant: 'primary', size: 'lg' })}
              >
                Start with the daily loop <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#cheat-sheet"
                className={buttonVariants({ variant: 'outline', size: 'lg' })}
              >
                <Terminal className="h-4 w-4" /> Jump to cheat sheet
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" /> Beginner-friendly
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" /> Copy-ready commands
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" /> GitHub pull request flow
              </span>
            </div>
          </div>

          <div className="w-full rounded-xl border border-slate-200/80 bg-white/60 p-4 lg:w-64 dark:border-white/10 dark:bg-white/5">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              The loop
            </p>
            <ol className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500/10 text-[10px] font-bold text-brand-600 dark:text-brand-300">
                  1
                </span>
                Inspect
              </li>
              <li className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500/10 text-[10px] font-bold text-brand-600 dark:text-brand-300">
                  2
                </span>
                Stage
              </li>
              <li className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500/10 text-[10px] font-bold text-brand-600 dark:text-brand-300">
                  3
                </span>
                Commit
              </li>
              <li className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500/10 text-[10px] font-bold text-brand-600 dark:text-brand-300">
                  4
                </span>
                Push
              </li>
            </ol>
          </div>
        </div>
      </header>

      <nav
        aria-label="On this page"
        className="rounded-2xl border border-slate-200/80 bg-white/60 p-2 dark:border-white/10 dark:bg-white/[0.03]"
      >
        <div className="flex flex-wrap gap-1">
          {sectionLinks.map(({ id, label, Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-brand-500/10 hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-300"
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </a>
          ))}
        </div>
      </nav>

      <div className="space-y-10">
        <Reveal>
          <GuideSection
            id="mental-model"
            title="The four places work moves through"
            subtitle="Git stores snapshots, not a pile of file diffs."
            Icon={Workflow}
          >
            <Card>
              <CardBody className="space-y-4">
                <Markdown>{`Git records **snapshots** of your project. Most commands are simply about moving work between four places, or comparing what is in each one.`}</Markdown>
                <div className="grid gap-2 sm:grid-cols-2">
                  {places.map((place) => (
                    <div
                      key={place.name}
                      className={cn('rounded-xl border p-3', placeTone[place.tone])}
                    >
                      <p className="text-sm font-semibold">{place.name}</p>
                      <p className="mt-1 text-xs leading-5 opacity-80">{place.detail}</p>
                      <p className="mt-2 font-mono text-[11px] opacity-70">{place.command}</p>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            <Card className="border-brand-500/20 bg-brand-500/5">
              <CardBody className="flex gap-3">
                <Cloud className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Git is the tool. GitHub is the meeting place.
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Git works offline and tracks history on your machine. GitHub hosts remotes and
                    adds pull requests, reviews, issues, and Actions on top.
                  </p>
                </div>
              </CardBody>
            </Card>
          </GuideSection>
        </Reveal>

        <Reveal>
          <GuideSection
            id="setup"
            title="Set up once"
            subtitle="Identity, default branch, and a way to authenticate with GitHub."
            Icon={Terminal}
          >
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardBody className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Tell Git who you are
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    These values appear in every commit you create.
                  </p>
                  <CodeBlock code={setupIdentity} language="bash" caption="One-time global setup" />
                </CardBody>
              </Card>

              <Card>
                <CardBody className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Authenticate with GitHub
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Use the GitHub CLI for HTTPS, or generate an SSH key if you prefer SSH.
                  </p>
                  <CodeBlock code={setupAuth} language="bash" caption="Choose one path" />
                </CardBody>
              </Card>
            </div>

            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardBody className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Never paste personal access tokens into source files or commit them. Use a
                  credential manager, the GitHub CLI, or SSH.
                </p>
              </CardBody>
            </Card>
          </GuideSection>
        </Reveal>

        <Reveal>
          <GuideSection
            id="start-repo"
            title="Start or clone a repository"
            subtitle="Create a local repo from scratch, or copy an existing one from GitHub."
            Icon={FolderGit2}
          >
            <Card>
              <CardBody className="space-y-3">
                <Markdown>{`First confirm Git is installed with \`git --version\`. If the command is missing, install Git for your platform before continuing.

A repository starts in one of two ways: create it locally, or clone an existing remote. Either way, the first push is what connects your local history to GitHub.`}</Markdown>
              </CardBody>
            </Card>

            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardBody className="space-y-3">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <FolderGit2 className="h-4 w-4 text-brand-500" /> Start from scratch
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Initialise locally, commit, then add the GitHub remote and push.
                  </p>
                  <CodeBlock
                    code={newRepoCommands}
                    language="bash"
                    caption="Replace OWNER/REPO with the real repository"
                  />
                </CardBody>
              </Card>

              <Card>
                <CardBody className="space-y-3">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <Cloud className="h-4 w-4 text-brand-500" /> Clone an existing repo
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Cloning downloads the full history and sets <code className="font-mono">origin</code>{' '}
                    for you.
                  </p>
                  <CodeBlock code={cloneCommands} language="bash" caption="Start a feature branch after cloning" />
                </CardBody>
              </Card>
            </div>

            <Card>
              <CardBody className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <ShieldCheck className="h-4 w-4 text-brand-500" /> Ignore what should not be
                  committed
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Commit a <code className="font-mono">.gitignore</code> before adding dependencies,
                  build output, or local secrets.
                </p>
                <CodeBlock code={gitignoreSample} language="bash" caption="A minimal starting point" />
              </CardBody>
            </Card>
          </GuideSection>
        </Reveal>

        <Reveal>
          <GuideSection
            id="daily-workflow"
            title="The daily workflow"
            subtitle="Inspect first, stage intentionally, commit one logical change, then share it."
            Icon={GitCommitHorizontal}
          >
            <Card>
              <CardBody className="space-y-4">
                <CodeBlock code={dailyCommands} language="bash" caption="The loop you will repeat most days" />
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200/70 p-3 dark:border-white/10">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Inspect</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      <code className="font-mono">git status</code> tells you where you are.
                      <code className="font-mono"> git diff</code> shows unstaged edits;
                      <code className="font-mono"> git diff --staged</code> shows what will commit.
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200/70 p-3 dark:border-white/10">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Stage</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      <code className="font-mono">git add -p</code> lets you accept or skip each
                      hunk instead of staging everything blindly.
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200/70 p-3 dark:border-white/10">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Commit</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      One logical change per commit. Use an imperative message that explains why
                      the change exists.
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200/70 p-3 dark:border-white/10">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Share</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      <code className="font-mono">git push -u origin HEAD</code> publishes the
                      current branch and sets its upstream in one step.
                    </p>
                  </div>
                </div>
              </CardBody>
            </Card>
          </GuideSection>
        </Reveal>

        <Reveal>
          <GuideSection
            id="branches"
            title="Branches, merges, and conflicts"
            subtitle="Make changes on a branch, then integrate deliberately."
            Icon={GitBranch}
          >
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardBody className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    A normal branch flow
                  </h3>
                  <CodeBlock code={branchCommands} language="bash" caption="Create, merge, delete" />
                </CardBody>
              </Card>

              <Card>
                <CardBody className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    When a merge conflicts
                  </h3>
                  <CodeBlock code={conflictCommands} language="bash" caption="Resolve, stage, commit" />
                </CardBody>
              </Card>
            </div>

            <Card>
              <CardBody className="space-y-4">
                <Markdown>{`**Merge or rebase?** Both integrate work. Choose based on whether the branch is shared.

| Situation | Prefer | Why |
| --- | --- | --- |
| Bringing a feature into main | Merge | Preserves the real history and merge commit |
| Cleaning up your own local branch | Rebase | Produces a linear history |
| A branch other people already pulled | Avoid rebase | Rewriting commits breaks their history |`}</Markdown>
                <CodeBlock code={rebaseCommands} language="bash" caption="Rebase only a branch you own" />
                <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-3 text-sm text-slate-600 dark:text-slate-300">
                  Use <code className="font-mono">--force-with-lease</code>, never plain
                  <code className="font-mono"> --force</code>, and only after rewriting a branch
                  that is exclusively yours.
                </div>
              </CardBody>
            </Card>
          </GuideSection>
        </Reveal>

        <Reveal>
          <GuideSection
            id="github"
            title="GitHub collaboration"
            subtitle="Push a branch, open a pull request, get review, merge safely."
            Icon={GitPullRequest}
          >
            <Card>
              <CardBody className="space-y-4">
                <Markdown>{`A **remote** is a named URL for another copy of the repository. By convention, \`origin\` is your fork or main repository; \`upstream\` is the original repository when you fork.

The GitHub flow is short: make a branch, commit, push, open a pull request, address review, then merge and delete the branch.`}</Markdown>
                <CodeBlock code={githubCommands} language="bash" caption="Remote, sync, publish, open a PR" />
              </CardBody>
            </Card>

            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardBody className="space-y-3">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <GitPullRequest className="h-4 w-4 text-brand-500" /> Pull request checklist
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {[
                      'The diff is small enough to review carefully.',
                      'Tests and type checks pass locally.',
                      'The description explains the problem and the approach.',
                      'No secrets, generated files, or unrelated formatting noise.',
                      'Screenshots or recordings are included for UI changes.',
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>

              <Card>
                <CardBody className="space-y-3">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <Cloud className="h-4 w-4 text-brand-500" /> Fork and upstream
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    When you contribute to someone else&apos;s repository, keep your fork in sync.
                  </p>
                  <CodeBlock code={forkCommands} language="bash" caption="Replace OWNER/REPO with the real URL" />
                </CardBody>
              </Card>
            </div>

            <Card className="border-emerald-500/20 bg-emerald-500/5">
              <CardBody className="flex gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  On a team repository, required checks and reviews usually block merging. Treat a
                  green pull request as the handoff point, not the finish line: keep it updated
                  until it lands.
                </p>
              </CardBody>
            </Card>
          </GuideSection>
        </Reveal>

        <Reveal>
          <GuideSection
            id="undo"
            title="Undo and recovery"
            subtitle="Use the smallest undo that solves the problem."
            Icon={Undo2}
          >
            <Card>
              <CardBody className="space-y-4">
                <Markdown>{`| Goal | Command | Risk |
| --- | --- | --- |
| Discard unstaged changes in one file | \`git restore <file>\` | Destructive |
| Unstage a file | \`git restore --staged <file>\` | Safe |
| Fix the last local commit | \`git commit --amend\` | Rewrites local history |
| Undo a commit on a shared branch | \`git revert <sha>\` | Safe: adds a new commit |
| Move a local branch back one commit | \`git reset --soft HEAD~1\` | Local only |
| Remove the last commit and its changes | \`git reset --hard HEAD~1\` | Destructive |
| Park unfinished work | \`git stash push -m "wip"\` | Safe |
| Find a lost commit | \`git reflog\` | Read-only |`}</Markdown>
                <CodeBlock code={recoveryCommands} language="bash" caption="Stash and reflog are your safety net" />
              </CardBody>
            </Card>

            <Card className="border-rose-500/20 bg-rose-500/5">
              <CardBody className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Destructive commands do not ask twice.
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    <code className="font-mono">git reset --hard</code> discards uncommitted work.
                    On a shared branch, prefer <code className="font-mono">git revert</code> over
                    rewriting history.
                  </p>
                </div>
              </CardBody>
            </Card>
          </GuideSection>
        </Reveal>

        <Reveal>
          <GuideSection
            id="troubleshooting"
            title="Troubleshooting common errors"
            subtitle="Read the error, inspect status, and choose a safe exit before forcing anything."
            Icon={LifeBuoy}
          >
            <Card>
              <CardBody className="space-y-2">
                <Markdown>{`Most Git errors are recoverable. Start with \`git status\`, read the hint Git prints, and avoid \`--force\` unless the branch is exclusively yours.`}</Markdown>
              </CardBody>
            </Card>

            <div className="grid gap-4 lg:grid-cols-2">
              {troubleshooting.map((problem) => (
                <Card key={problem.title}>
                  <CardBody className="space-y-3">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                      <Wrench className="h-4 w-4 text-brand-500" />
                      {problem.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {problem.symptom}
                    </p>
                    <CodeBlock code={problem.code} language="bash" />
                  </CardBody>
                </Card>
              ))}
            </div>

            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardBody className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  If a fix would rewrite shared history, stop and coordinate first. A revert is
                  usually safer than a force push.
                </p>
              </CardBody>
            </Card>
          </GuideSection>
        </Reveal>

        <Reveal>
          <GuideSection
            id="cheat-sheet"
            title="Cheat sheet"
            subtitle="The commands worth memorising, grouped by job."
            Icon={BookOpen}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {cheatSheets.map((group) => (
                <Card key={group.title}>
                  <CardBody className="space-y-3">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                      <group.Icon className="h-4 w-4 text-brand-500" />
                      {group.title}
                    </h3>
                    <CodeBlock code={group.code} language="bash" />
                  </CardBody>
                </Card>
              ))}
            </div>
          </GuideSection>
        </Reveal>

        <Reveal>
          <GuideSection
            id="team-rules"
            title="Team rules that prevent pain"
            subtitle="Small habits that keep history readable and collaboration calm."
            Icon={ShieldCheck}
          >
            <Card className="border-slate-200/80 bg-gradient-to-br from-brand-500/5 to-emerald-500/5 dark:border-white/10">
              <CardBody>
                <div className="grid gap-2 sm:grid-cols-2">
                  {teamRules.map((rule) => (
                    <div
                      key={rule}
                      className="flex gap-2 rounded-lg border border-slate-200/70 bg-white/60 p-3 text-sm text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{rule}</span>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </GuideSection>
        </Reveal>
      </div>
    </div>
  );
}
