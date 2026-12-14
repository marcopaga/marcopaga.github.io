# Homepage

Install Hugo locally to edit and preview this site. CI currently uses Hugo 0.172.2.

## Edit & Preview

Starting the local instance: `hugo server -D`

Access via [http://localhost:1313]

## Automated Dependency Management

This repository uses Renovate bot for automated dependency updates with built-in testing and auto-merge capabilities.

### How It Works

1. **Renovate bot** runs weekly (Mondays before 6am CET) and checks for dependency updates
2. **Test workflow** (`.github/workflows/test.yml`) automatically validates all PRs:
   - **Build test**: Verifies Hugo builds successfully
   - **Content validation**: Checks critical pages exist and have valid HTML structure
3. **Auto-merge**: GitHub Actions patch/minor updates and Docker image patches can auto-merge after required checks pass
4. **Manual review**: Major updates and Hugo version changes require manual approval

### What Gets Auto-Merged

- ✅ GitHub Actions patch and minor updates
- ✅ Docker image patches

### What Requires Manual Review

- ⚠️ Major version updates (e.g., v2.0.0 → v3.0.0)
- ⚠️ Hugo version updates (breaking changes common)
- ⚠️ Theme submodule updates

Configure branch protection or a ruleset for `main` requiring `build-test`,
`content-validation`, and `validate-seo` before enabling auto-merge. Restrict
bypass permissions. Renovate relies on GitHub to enforce these requirements.
See [RENOVATE_SETUP.md](./RENOVATE_SETUP.md) for setup details.

### Configuration Files

- `renovate.json`: Renovate bot configuration with auto-merge rules
- `.github/workflows/test.yml`: Automated testing workflow
- `.github/workflows/deploy.yml`: Deployment workflow
