# Review notes

The notes here record visual and build checks made during review. The
screenshots, share-card proofs and viewport archives they describe were
removed from the working tree to keep clones small (about 88 MB). They are
still in git history at commit `0053fce`. To restore a folder locally:

```bash
git checkout 0053fce -- docs/review/theme-specimen
```

Image links in `theme-specimen/README.md` and `64-icons/README.md` resolve
only after such a restore.

New screenshots belong in the pull request that needs them (attach them to
the PR description or a comment), not in the repository. `.gitignore` keeps
image and zip files under `docs/review/` out of commits.
