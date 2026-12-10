const homePageHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="无限邮 InfiniMail —— 基于 Cloudflare 的一站式邮箱服务平台，支持多域名邮箱收发、附件管理、邮件推送与第三方登录。">
<title>无限邮 InfiniMail - 一站式邮箱服务平台</title>
<script>
  // 已登录用户（本地存有 token）自动进入应用；未登录访客与抓取工具留在介绍页。
  try {
    if (localStorage.getItem('token')) {
      window.location.replace('/inbox');
    }
  } catch (e) {}
</script>
<style>
  :root { color-scheme: light dark; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
    line-height: 1.7; color: #1f2329; background: #f5f6f7;
  }
  a { color: #1890ff; text-decoration: none; }
  a:hover { text-decoration: underline; }
  .nav {
    display: flex; align-items: center; justify-content: space-between;
    max-width: 1080px; margin: 0 auto; padding: 18px 24px;
  }
  .brand { font-size: 20px; font-weight: 700; color: #1f2329; display: flex; align-items: center; gap: 8px; }
  .brand .dot { width: 12px; height: 12px; border-radius: 3px; background: #1890ff; display: inline-block; }
  .nav-links { display: flex; gap: 20px; align-items: center; font-size: 14px; }
  .btn {
    display: inline-block; background: #1890ff; color: #fff !important; padding: 9px 22px;
    border-radius: 8px; font-size: 15px; font-weight: 600;
  }
  .btn:hover { background: #40a9ff; text-decoration: none; }
  .btn.ghost { background: transparent; color: #1890ff !important; border: 1px solid #1890ff; }
  .hero { max-width: 820px; margin: 0 auto; padding: 70px 24px 40px; text-align: center; }
  .hero h1 { font-size: 40px; line-height: 1.25; margin-bottom: 18px; }
  .hero h1 .accent { color: #1890ff; }
  .hero p.lead { font-size: 18px; color: #5a6069; margin-bottom: 30px; }
  .hero .cta { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
  .section { max-width: 1080px; margin: 0 auto; padding: 30px 24px; }
  .section h2 { font-size: 24px; text-align: center; margin-bottom: 8px; }
  .section .sub { text-align: center; color: #8a9099; margin-bottom: 34px; font-size: 15px; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .card {
    background: #fff; border-radius: 12px; padding: 26px 24px;
    box-shadow: 0 1px 4px rgba(0,0,0,.06);
  }
  .card .ico { font-size: 26px; margin-bottom: 12px; }
  .card h3 { font-size: 17px; margin-bottom: 8px; }
  .card p { font-size: 14px; color: #5a6069; }
  .about { background: #fff; border-radius: 12px; padding: 34px; box-shadow: 0 1px 4px rgba(0,0,0,.06); }
  .about h2 { text-align: left; margin-bottom: 14px; }
  .about p { font-size: 15px; color: #3a3f45; margin-bottom: 12px; }
  .footer {
    max-width: 1080px; margin: 40px auto 0; padding: 28px 24px 50px;
    border-top: 1px solid #e6e8eb; text-align: center; color: #8a9099; font-size: 13px;
  }
  .footer .links { margin-bottom: 12px; display: flex; gap: 18px; justify-content: center; flex-wrap: wrap; }
  @media (prefers-color-scheme: dark) {
    body { background: #17181a; color: #e6e8eb; }
    .brand { color: #e6e8eb; }
    .card, .about { background: #232527; box-shadow: none; }
    .card p, .about p { color: #c9ccd1; }
    .hero p.lead { color: #aeb3ba; }
    .footer { border-top-color: #3a3d40; }
  }
  @media (max-width: 760px) {
    .grid { grid-template-columns: 1fr; }
    .hero h1 { font-size: 30px; }
    .hero { padding: 44px 20px 24px; }
    .nav-links a:not(.btn) { display: none; }
  }
</style>
</head>
<body>
  <nav class="nav">
    <div class="brand"><span class="dot"></span>无限邮 InfiniMail</div>
    <div class="nav-links">
      <a href="#features">功能</a>
      <a href="#about">关于</a>
      <a href="/privacy">隐私政策</a>
      <a class="btn" href="/login">登录 / 注册</a>
    </div>
  </nav>

  <header class="hero">
    <h1>一个域名，<span class="accent">无限邮箱</span></h1>
    <p class="lead">无限邮 InfiniMail 是基于 Cloudflare 构建的一站式邮箱服务平台。只需一个域名，即可创建和管理多个邮箱地址，支持邮件收发、附件存储、邮件推送与第三方账号登录，轻量、安全、低成本。</p>
    <div class="cta">
      <a class="btn" href="/login">立即登录 / 注册</a>
      <a class="btn ghost" href="#features">了解功能</a>
    </div>
  </header>

  <section class="section" id="features">
    <h2>核心功能</h2>
    <p class="sub">为个人与团队提供简洁高效的邮箱体验</p>
    <div class="grid">
      <div class="card"><div class="ico">📧</div><h3>多域名邮箱</h3><p>绑定一个或多个域名，按需创建多个邮箱地址，集中管理收件与发件。</p></div>
      <div class="card"><div class="ico">📎</div><h3>附件收发</h3><p>支持附件上传与下载，使用对象存储安全保存文件，随时随地访问。</p></div>
      <div class="card"><div class="ico">🔔</div><h3>邮件推送</h3><p>收到邮件后可转发到 Telegram 机器人、其他邮箱或 Webhook，不错过重要信息。</p></div>
      <div class="card"><div class="ico">🔐</div><h3>第三方登录</h3><p>支持 Google、GitHub 等账号快捷登录，也可使用邮箱密码注册。</p></div>
      <div class="card"><div class="ico">🛡️</div><h3>权限管理</h3><p>基于角色的权限控制，管理员可管理用户、邮件与系统设置。</p></div>
      <div class="card"><div class="ico">📱</div><h3>响应式设计</h3><p>自适应电脑与手机浏览器，界面简洁，随时随地处理邮件。</p></div>
    </div>
  </section>

  <section class="section" id="about">
    <div class="about">
      <h2>关于无限邮 InfiniMail</h2>
      <p>无限邮 InfiniMail（InfiniMail）是一个开源的自托管邮箱服务，运行于 Cloudflare Workers 平台。它的目标是让用户以极低的成本拥有属于自己的邮箱服务：无需购买昂贵的企业邮箱，只要有一个域名，就能创建多个邮箱地址用于注册、接收验证码、日常通信等场景。</p>
      <p>本服务提供邮件接收与发送、附件管理、邮件通知推送、用户与权限管理等功能。我们重视用户隐私与数据安全，所有数据通过 HTTPS 加密传输，并存储于 Cloudflare 提供的数据库与对象存储中。我们不会出售用户数据，也不会将数据用于与服务无关的广告投放。</p>
      <p>使用本服务即表示您同意我们的<a href="/terms">服务条款</a>与<a href="/privacy">隐私政策</a>。本服务仅供合法合规的个人与团队通信使用，禁止用于发送垃圾邮件、欺诈或其他违法用途。</p>
    </div>
  </section>

  <footer class="footer">
    <div class="links">
      <a href="/login">登录</a>
      <a href="/privacy">隐私政策</a>
      <a href="/terms">服务条款</a>
      <a href="mailto:admin@gzmail.de5.net">联系我们</a>
    </div>
    <div>© 2026 无限邮 InfiniMail · 基于 Cloudflare 构建</div>
  </footer>
</body>
</html>`;

export default homePageHtml;
