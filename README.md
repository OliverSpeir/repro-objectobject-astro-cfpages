https://developers.cloudflare.com/workers/configuration/compatibility-flags/#enable-process-v2-implementation

This change to cloudflare breaks pages deployments, resulting in [object Object] response. Adding disable `disable_nodejs_process_v2` flag fixes it for pages projects.

This behavior also happens on workers projects with, updating to latest fixes. 

```js
"@cloudflare/unenv-preset": "2.7.5",
"wrangler": "4.40.3"
```