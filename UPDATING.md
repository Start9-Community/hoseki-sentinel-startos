# Updating the upstream version

This package runs the image that [bitcoin-control-center/bitcoin-control-center](https://github.com/bitcoin-control-center/bitcoin-control-center) publishes as `ghcr.io/bitcoin-control-center/bitcoin-control-center` in its Release 3 workflow.

## Determining the upstream version

```sh
gh release list -R bitcoin-control-center/bitcoin-control-center \
  --exclude-drafts --exclude-pre-releases --json tagName -q '.[].tagName'
```

Upstream tags look like `v1.0.0_0` (StartOS version `1.0.0:0`). The image tag drops the revision when it is 0 and writes it after a hyphen otherwise: `v1.0.0_0` is image `1.0.0`, `v1.0.0_1` is image `1.0.0-1`. The matching Release 3 run's **Publish app image** job summary prints the exact `image:` line.

## Applying the bump

1. Set `dockerTag` in `startos/manifest/index.ts` to `ghcr.io/bitcoin-control-center/bitcoin-control-center:<image tag>`.
2. Set `version` in `startos/versions/current.ts` to the matching StartOS version.
