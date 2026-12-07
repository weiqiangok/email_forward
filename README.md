# email-forwarder

基于 Cloudflare Email Workers 的邮件转发服务。

## 使用

```bash
npm install
cp .dev.vars.example .dev.vars   # 本地变量
npm run dev                      # 本地调试
npm run deploy                   # 部署
```

## 配置

1. 修改 `wrangler.toml` 里的 `DEFAULT_DEST`（需已在 Email Routing 的 Destination addresses 验证）
2. 在 `src/config.js` 配置路由规则和黑名单
3. （可选）`npx wrangler secret put WEBHOOK_URL`
4. 部署后到 Cloudflare 控制台 Email Routing，把地址或 Catch-all 的 Action 设为 Send to a Worker

## 自动部署（可选）

在 GitHub 仓库 Secrets 中添加 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`，推送到 main 分支即自动部署。
