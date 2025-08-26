// Provide env from
//   * window.env (dynamically created in public/env-config.js in docker container)
//   * process.env (for local development, injected from /.env or overridden by shell-variables when started with npm start / npm build)
export const env = (window as any).env || process.env;
