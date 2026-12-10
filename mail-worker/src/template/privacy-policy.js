const privacyPolicyHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="index, follow">
<title>隐私政策 / Privacy Policy - Cloud Mail</title>
<style>
  :root { color-scheme: light dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
    line-height: 1.7;
    color: #1f2329;
    background: #f5f6f7;
  }
  .wrap { max-width: 820px; margin: 0 auto; padding: 40px 24px 80px; }
  .card { background: #fff; border-radius: 12px; padding: 40px; box-shadow: 0 1px 4px rgba(0,0,0,.06); }
  h1 { font-size: 26px; margin: 0 0 6px; }
  h2 { font-size: 19px; margin: 32px 0 10px; border-left: 4px solid #1890ff; padding-left: 10px; }
  p, li { font-size: 15px; color: #3a3f45; }
  .updated { color: #8a9099; font-size: 13px; margin-bottom: 24px; }
  ul { padding-left: 22px; }
  a { color: #1890ff; text-decoration: none; }
  a:hover { text-decoration: underline; }
  .lang-switch { text-align: right; margin-bottom: 16px; font-size: 14px; }
  .divider { border: none; border-top: 1px solid #e6e8eb; margin: 48px 0; }
  @media (prefers-color-scheme: dark) {
    body { background: #17181a; color: #e6e8eb; }
    .card { background: #232527; box-shadow: none; }
    p, li { color: #c9ccd1; }
    .divider { border-top-color: #3a3d40; }
  }
  @media (max-width: 600px) { .card { padding: 24px; } .wrap { padding: 20px 14px 60px; } }
</style>
</head>
<body>
<div class="wrap">
  <div class="lang-switch"><a href="#english">English</a> | <a href="#chinese">中文</a></div>
  <div class="card">

    <section id="chinese">
      <h1>隐私政策</h1>
      <p class="updated">最后更新：2026 年 12 月 11 日</p>
      <p>欢迎使用 Cloud Mail（以下简称"本服务"）。我们非常重视您的隐私。本政策说明我们如何收集、使用、存储和保护您的信息。使用本服务即表示您同意本政策。</p>

      <h2>1. 我们收集的信息</h2>
      <ul>
        <li><strong>账户信息：</strong>您注册时提供的邮箱地址和密码（密码经加盐哈希存储，我们无法得知明文）。</li>
        <li><strong>第三方登录信息：</strong>当您选择使用 Google 等第三方账号登录时，我们仅获取您的公开基本资料（用户标识、昵称、头像）和邮箱地址，用于创建或关联本服务账户。我们不会获取您的第三方账号密码，也不会读取您在第三方平台的其他数据。</li>
        <li><strong>邮件数据：</strong>您通过本服务收发的邮件内容、附件及收发记录。</li>
        <li><strong>日志信息：</strong>登录 IP、设备与浏览器类型、活跃时间，用于安全审计与异常防护。</li>
      </ul>

      <h2>2. 我们如何使用信息</h2>
      <ul>
        <li>提供、维护和改进邮箱收发服务；</li>
        <li>验证身份、保障账户与系统安全；</li>
        <li>在您启用时，将邮件通知推送到您配置的渠道（如 Telegram、Webhook）。</li>
      </ul>
      <p>我们不会将您的个人信息出售给第三方，也不会用于与服务无关的广告投放。</p>

      <h2>3. 信息的存储与保护</h2>
      <p>您的数据存储在 Cloudflare 提供的数据库与对象存储中，传输过程采用 HTTPS 加密。我们采取合理的技术措施保护数据安全，但请理解互联网传输无法保证绝对安全。</p>

      <h2>4. 信息的共享</h2>
      <p>仅在以下情况我们才会共享您的信息：获得您的明确同意；为完成邮件投递所必需（如通过邮件服务商发送）；或依据法律法规的强制要求。</p>

      <h2>5. 您的权利</h2>
      <p>您可以随时在个人设置中修改账户信息，或注销账户以删除您的数据。如需协助，请通过下方联系方式与我们联系。</p>

      <h2>6. 第三方登录说明</h2>
      <p>使用 Google 登录即表示您授权我们访问上述基本资料。您可随时在 Google 账号的"安全性 → 第三方访问权限"中撤销对本服务的授权。</p>

      <h2>7. 政策更新</h2>
      <p>我们可能适时更新本政策，更新后将在本页面公布。重大变更会以适当方式通知您。</p>

      <h2>8. 联系我们</h2>
      <p>如有任何隐私相关问题，请联系：<a href="mailto:admin@gzmail.de5.net">admin@gzmail.de5.net</a></p>
    </section>

    <hr class="divider">

    <section id="english">
      <h1>Privacy Policy</h1>
      <p class="updated">Last updated: December 11, 2026</p>
      <p>Welcome to Cloud Mail (the "Service"). We value your privacy. This policy explains how we collect, use, store and protect your information. By using the Service you agree to this policy.</p>

      <h2>1. Information We Collect</h2>
      <ul>
        <li><strong>Account information:</strong> the email address and password you provide at registration (passwords are stored as salted hashes; we cannot see the plaintext).</li>
        <li><strong>Third-party sign-in:</strong> when you sign in with Google or another provider, we only receive your basic public profile (user ID, name, avatar) and email address to create or link your account. We never receive your third-party password or access other data on that platform.</li>
        <li><strong>Email data:</strong> the content, attachments and records of emails you send and receive through the Service.</li>
        <li><strong>Log information:</strong> login IP, device/browser type and activity time, used for security auditing and abuse prevention.</li>
      </ul>

      <h2>2. How We Use Information</h2>
      <ul>
        <li>To provide, maintain and improve the email service;</li>
        <li>To verify identity and protect account and system security;</li>
        <li>To push email notifications to channels you configure (e.g. Telegram, Webhook) when enabled.</li>
      </ul>
      <p>We do not sell your personal information to third parties, nor use it for unrelated advertising.</p>

      <h2>3. Storage and Protection</h2>
      <p>Your data is stored in databases and object storage provided by Cloudflare, and transmitted over HTTPS. We apply reasonable technical measures to protect your data, though no internet transmission can be guaranteed absolutely secure.</p>

      <h2>4. Sharing</h2>
      <p>We share your information only: with your explicit consent; as necessary to deliver email (e.g. via an email provider); or as required by law.</p>

      <h2>5. Your Rights</h2>
      <p>You may update your account information or delete your account and data at any time in personal settings. Contact us below for assistance.</p>

      <h2>6. Third-Party Sign-In</h2>
      <p>By signing in with Google you authorize us to access the basic profile described above. You can revoke this access anytime under Google Account → Security → Third-party access.</p>

      <h2>7. Changes</h2>
      <p>We may update this policy from time to time and will post changes on this page. Significant changes will be notified appropriately.</p>

      <h2>8. Contact</h2>
      <p>For any privacy questions, contact: <a href="mailto:admin@gzmail.de5.net">admin@gzmail.de5.net</a></p>
    </section>

  </div>
</div>
</body>
</html>`;

export default privacyPolicyHtml;
