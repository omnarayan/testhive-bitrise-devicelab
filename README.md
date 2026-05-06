# testhive-bitrise-devicelab

Proof-of-concept verifying that **Bitrise** can run Maestro tests on Android via **DeviceLab**.

## What's in here

- `prebuilt-apk/app-release.apk` — TestHive Android build (~19 MB)
- `maestro-tests/` — single login flow + shared helpers
- `bitrise.yml` — minimal Bitrise workflow that calls DeviceLab

## How it works

The Bitrise workflow runs one script step:

```bash
curl -fsSL "$DEVICELAB_TEST_NODE_URL" | sh -s -- \
  --framework maestro \
  --platform android \
  --app "$BITRISE_SOURCE_DIR/prebuilt-apk/app-release.apk" \
  --tests "$BITRISE_SOURCE_DIR/maestro-tests"
```

DeviceLab provides a curl-able installer that runs the test on a real device and streams results back.

## Setup

1. Create a Bitrise app pointing at this repo. Project type: **Other**. Paste `bitrise.yml` into the YAML editor.
2. In **Workflow Editor → Secrets**, add:
   - Key: `DEVICELAB_TEST_NODE_URL`
   - Value: your DeviceLab test node URL (e.g. `https://app.devicelab.dev/test-node/XXXX`)
3. Trigger the `primary` workflow.

## Running locally (sanity check)

```bash
export DEVICELAB_TEST_NODE_URL="https://app.devicelab.dev/test-node/XXXX"
curl -fsSL "$DEVICELAB_TEST_NODE_URL" | sh -s -- \
  --framework maestro \
  --platform android \
  --app "$(pwd)/prebuilt-apk/app-release.apk" \
  --tests "$(pwd)/maestro-tests"
```
