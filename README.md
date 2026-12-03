# Helpdesk API
Requires Node.js 22 or newer. No external dependencies.
## Run locally
```sh
npm install
npm test
npm start
```
Visit http://localhost:3000 and http://localhost:3000/health. Stop with Ctrl+C.
Set PORT, HOST and APP_NAME as environment variables. For a temporary EC2 direct-access test use `HOST=0.0.0.0 npm start`; restrict the security group to your IP. Prefer loopback behind Nginx. Use an unprivileged account and systemd for persistent deployment. Commit the generated package-lock.json before using npm ci in CI. No secrets needed.
