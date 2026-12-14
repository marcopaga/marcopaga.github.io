# Renovate Bot Setup

`renovate.json` schedules dependency updates for Mondays before 6am Berlin
time. Renovate may auto-merge GitHub Actions patch/minor updates and Docker
image patches. Major updates, Hugo updates, and theme submodule changes require
manual review. Hugo and sitespeed versions are tracked in the workflows.

## Required GitHub settings

1. Install the [Renovate GitHub App](https://github.com/apps/renovate) for this repository.
2. Enable **Allow auto-merge** in Settings → General → Pull Requests.
3. Add branch protection or a ruleset for `main` that requires these checks:
   - `build-test`
   - `content-validation`
   - `validate-seo`
4. Restrict bypass permissions and verify that Renovate cannot bypass the rules.

GitHub enforces the checks; the Renovate configuration does not replace branch
protection. Required reviews should be configured according to your policy;
they also apply to Renovate unless a separate, explicitly reviewed rule says
otherwise.

## Verify

Check the Renovate dashboard for configuration errors. Open a test PR and
confirm all three checks appear and block merging until they pass. Verify a
Hugo update PR does not have auto-merge enabled and that a patch/minor Action
update behaves as intended. Existing PRs may need to be rebased or recreated
by Renovate after the configuration changes.
