# Updating routstrd

## Determining the upstream version

The upstream routstrd version is tracked via:
- Git tag: `gh release view -R routstr/routstrd --json tagName -q .tagName`
- The Dockerfile builds from the `upstream-project/` submodule: `git submodule update --remote upstream-project`
- SDK dependency: `@routstr/sdk` pinned in the Dockerfile (`bun add @routstr/sdk@<version>`)

## Applying the bump

1. Update the submodule: `git -C upstream-project fetch && git -C upstream-project checkout <tag>`
2. Update the SDK version in `Dockerfile` if changed: `bun add @routstr/sdk@<new_version>`
3. Update version in `startos/versions/current.ts` — if the upstream has breaking schema changes, create a new version file with migration; otherwise rename current.ts in place.
4. Update release notes in `current.ts` with the new version info.
5. Update the SDK dependency in the Dockerfile RUN command if the upstream changed it.
6. Build and test: `npm run build && make`
7. Commit: `git add -A && git commit -m "bump: routstrd v<new_version>"`
