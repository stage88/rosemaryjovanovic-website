#!/usr/bin/env bash
set -euo pipefail

: "${SITE_BUCKET:?Missing site bucket}"
: "${CLOUDFRONT_DISTRIBUTION_ID:?Missing CloudFront distribution}"
for page in bin/index.html bin/403/index.html bin/404.html; do
  if [[ ! -s "$page" ]]; then
    echo "Missing or empty page: $page" >&2
    exit 1
  fi
done

# Keep previous chunks available for cached pages and interrupted releases.
# Next can leave a local development cache under bin/dev.
destination="s3://$SITE_BUCKET/"
aws s3 cp bin/ "$destination" --recursive \
  --exclude '*.html' --exclude '*.txt' --exclude 'dev/*'
aws s3 cp bin/ "$destination" --recursive \
  --exclude '*' --include '*.txt' --include '*.html' --exclude 'index.html' --exclude 'dev/*'
aws s3 cp bin/index.html "${destination}index.html"
bash invalidate.sh
