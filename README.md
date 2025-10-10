https://developers.cloudflare.com/workers/configuration/compatibility-flags/#enable-process-v2-implementation

This change to cloudflare breaks pages deployments, resulting in [object Object] response

## Working configs

```json
// wrangler.jsonc
{
  "name": "...",
  "compatibility_date": "2025-09-14",
  "compatibility_flags": ["nodejs_compat"],
  "pages_build_output_dir": "./dist"
}
```

```json
// wrangler.jsonc
{
  "name": "...",
  "compatibility_date": "2025-09-15",
  "compatibility_flags": [
    "nodejs_compat",
    "disable_nodejs_process_v2"
  ],
  "pages_build_output_dir": "./dist"
}
```

## Broken configs

```json
// wrangler.jsonc
{
  "name": "...",
  "compatibility_date": "2025-09-15",
  "compatibility_flags": [
    "nodejs_compat"
  ],
  "pages_build_output_dir": "./dist"
}
```