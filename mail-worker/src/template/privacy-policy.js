const privacyPolicyHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="index, follow">
<title>隐私政策 / Privacy Policy - 无限邮 InfiniMail</title>
<style>
  :root { color-scheme: light dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
    line-height: 1.7; color: #1f2329; background: #f5f6f7;
  }
  .wrap { max-width: 860px; margin: 0 auto; padding: 40px 24px 80px; }
  .card { background: #fff; border-radius: 12px; padding: 40px; box-shadow: 0 1px 4px rgba(0,0,0,.06); }
  h1 { font-size: 26px; margin: 0 0 6px; }
  h2 { font-size: 19px; margin: 32px 0 10px; border-left: 4px solid #1890ff; padding-left: 10px; }
  h3 { font-size: 16px; margin: 20px 0 8px; }
  p, li { font-size: 15px; color: #3a3f45; }
  .updated { color: #8a9099; font-size: 13px; margin-bottom: 24px; }
  ul { padding-left: 22px; }
  table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 14px; }
  th, td { border: 1px solid #e6e8eb; padding: 8px 12px; text-align: left; vertical-align: top; }
  th { background: #f5f6f7; }
  a { color: #1890ff; text-decoration: none; }
  a:hover { text-decoration: underline; }
  .lang-switch { text-align: right; margin-bottom: 16px; font-size: 14px; }
  .divider { border: none; border-top: 1px solid #e6e8eb; margin: 48px 0; }
  .home-link { display: inline-block; margin-bottom: 18px; font-size: 14px; }
  @media (prefers-color-scheme: dark) {
    body { background: #17181a; color: #e6e8eb; }
    .card { background: #232527; box-shadow: none; }
    p, li { color: #c9ccd1; }
    th { background: #2c2e30; }
    th, td { border-color: #3a3d40; }
    .divider { border-top-color: #3a3d40; }
  }
  @media (max-width: 600px) { .card { padding: 24px; } .wrap { padding: 20px 14px 60px; } }
</style>
</head>
<body>
<div class="wrap">
  <div class="lang-switch"><a href="#english">English</a> | <a href="#chinese">中文</a></div>
  <div class="card">
    <a class="home-link" href="/">← 返回首页 / Back to home</a>

    <section id="chinese">
      <h1>隐私政策</h1>
      <p class="updated">最后更新：2026 年 12 月 11 日</p>
      <p>欢迎使用<strong>无限邮 InfiniMail</strong>（以下简称"本服务"或"我们"）。本服务是一个基于 Cloudflare 的自托管邮箱平台，提供邮件收发、附件管理、邮件推送及第三方账号登录等功能。我们深知隐私的重要性，本政策详细说明我们收集哪些数据、为何收集、如何使用与共享、保留多久，以及您享有的权利。使用本服务即表示您同意本政策。</p>

      <h2>1. 我们收集的数据及用途</h2>
      <table>
        <tr><th>数据类别</th><th>具体内容</th><th>收集目的</th></tr>
        <tr><td>账户信息</td><td>邮箱地址、密码（加盐哈希存储，我们无法得知明文）</td><td>创建与验证账户、登录鉴权</td></tr>
        <tr><td>第三方登录资料</td><td>通过 Google / GitHub 登录时获取的用户标识、昵称、头像、邮箱地址</td><td>创建或关联本服务账户，实现快捷登录</td></tr>
        <tr><td>邮件数据</td><td>您收发的邮件正文、主题、附件、收发件人及时间记录</td><td>提供邮箱收发与存储核心功能</td></tr>
        <tr><td>日志与安全信息</td><td>登录 IP、设备与浏览器类型、活跃时间</td><td>安全审计、异常登录防护、故障排查</td></tr>
        <tr><td>设置偏好</td><td>界面语言、主题、邮件推送配置等</td><td>提供个性化体验</td></tr>
      </table>
      <p>我们<strong>不会</strong>收集您的第三方账号密码，<strong>不会</strong>读取您在 Google / GitHub 等平台上的其他数据（如云端硬盘、通讯录），也<strong>不会</strong>收集与服务无关的敏感个人信息。</p>

      <h2>2. 第三方登录（Google）数据使用说明</h2>
      <p>当您选择"使用 Google 登录"时，我们仅请求 <code>openid</code>、<code>profile</code>、<code>email</code> 这三项基础权限，用于获取您的唯一标识、昵称、头像和邮箱地址，以创建或关联本服务账户。我们对 Google 数据的使用严格遵守《Google API 服务用户数据政策》，包括"有限使用"要求：</p>
      <ul>
        <li>仅将 Google 数据用于向您提供本服务的登录与账户功能；</li>
        <li>不会将 Google 数据用于广告投放、信用评估或任何无关用途；</li>
        <li>不会出售 Google 数据，也不会将其转移给第三方，除非为提供服务所必需、获得您的同意或法律要求；</li>
        <li>不会将 Google 数据用于训练通用人工智能模型。</li>
      </ul>
      <p>您可随时在 Google 账号的"安全性 → 第三方访问权限"中撤销对本服务的授权。</p>

      <h2>3. 数据的使用方式</h2>
      <ul>
        <li>提供、维护和改进邮箱收发服务；</li>
        <li>验证身份、保障账户与系统安全；</li>
        <li>在您启用时，将邮件通知推送到您配置的渠道（如 Telegram、Webhook、其他邮箱）；</li>
        <li>响应您的支持请求。</li>
      </ul>
      <p>我们不会将您的个人信息出售给第三方，也不会用于与服务无关的广告投放。</p>

      <h2>4. 数据的共享与披露</h2>
      <p>仅在以下情况我们才会共享您的数据：</p>
      <ul>
        <li><strong>获得您的明确同意；</strong></li>
        <li><strong>为完成邮件投递所必需：</strong>例如通过邮件服务商（如 Resend）或 Cloudflare 邮件服务发送邮件；</li>
        <li><strong>基础设施提供商：</strong>数据存储于 Cloudflare 提供的数据库与对象存储，Cloudflare 作为受托处理方按我们的指令处理数据；</li>
        <li><strong>法律要求：</strong>依据法律法规、司法或行政机关的强制要求。</li>
      </ul>

      <h2>5. 数据的存储与保护</h2>
      <p>您的数据存储在 Cloudflare 提供的 D1 数据库、KV 与 R2 对象存储中，传输过程采用 HTTPS/TLS 加密。密码以加盐哈希形式存储。我们采取合理的技术与管理措施保护数据安全，但请理解互联网传输与电子存储无法保证绝对安全。</p>

      <h2>6. 数据保留期限</h2>
      <ul>
        <li>账户与邮件数据：在您账户存续期间保留，直至您主动删除或注销账户；</li>
        <li>若您启用"自动清理"功能，超过设定天数的邮件将被自动删除；</li>
        <li>安全日志：保留用于审计与防护所需的合理期限；</li>
        <li>注销账户后，我们将删除或匿名化您的个人数据，法律法规要求保留的除外。</li>
      </ul>

      <h2>7. 您的权利</h2>
      <p>您对自己的数据享有以下权利：</p>
      <ul>
        <li><strong>访问与更正：</strong>在个人设置中查看和修改账户信息；</li>
        <li><strong>删除：</strong>删除邮件、附件，或注销账户以删除全部数据；</li>
        <li><strong>撤回同意：</strong>撤销第三方登录授权、关闭邮件推送；</li>
        <li><strong>获取副本 / 提出疑问：</strong>通过下方联系方式与我们联系。</li>
      </ul>

      <h2>8. Cookie 与本地存储</h2>
      <p>本服务使用浏览器本地存储（localStorage）保存登录令牌与界面偏好，以维持登录状态和个性化设置。我们不使用第三方广告追踪 Cookie。</p>

      <h2>9. 儿童隐私</h2>
      <p>本服务不面向 13 岁以下儿童。我们不会有意收集儿童的个人信息。如发现误收集，请联系我们删除。</p>

      <h2>10. 政策更新</h2>
      <p>我们可能适时更新本政策，更新后将在本页面公布并修订"最后更新"日期。重大变更会以适当方式通知您。继续使用本服务即视为接受更新后的政策。</p>

      <h2>11. 联系我们</h2>
      <p>如有任何隐私相关问题或权利请求，请联系：<a href="mailto:admin@gzmail.de5.net">admin@gzmail.de5.net</a></p>
    </section>

    <hr class="divider">

    <section id="english">
      <h1>Privacy Policy</h1>
      <p class="updated">Last updated: December 11, 2026</p>
      <p>Welcome to <strong>InfiniMail</strong> (the "Service", "we"). InfiniMail is a self-hosted email platform built on Cloudflare, providing email sending/receiving, attachment management, notifications and third-party sign-in. This policy explains what data we collect, why, how we use and share it, how long we keep it, and your rights. By using the Service you agree to this policy.</p>

      <h2>1. Data We Collect and Why</h2>
      <table>
        <tr><th>Category</th><th>Details</th><th>Purpose</th></tr>
        <tr><td>Account</td><td>Email address, password (stored as a salted hash; we cannot see plaintext)</td><td>Account creation, authentication</td></tr>
        <tr><td>Third-party sign-in</td><td>User ID, name, avatar and email obtained via Google / GitHub sign-in</td><td>Create or link your account for quick sign-in</td></tr>
        <tr><td>Email data</td><td>Content, subject, attachments, sender/recipient and timestamps of your emails</td><td>Core email sending/receiving and storage</td></tr>
        <tr><td>Log & security</td><td>Login IP, device/browser type, activity time</td><td>Security auditing, abuse prevention, troubleshooting</td></tr>
        <tr><td>Preferences</td><td>Language, theme, notification settings</td><td>Personalized experience</td></tr>
      </table>
      <p>We do <strong>not</strong> collect your third-party passwords, do <strong>not</strong> access other data on Google/GitHub (such as Drive or contacts), and do <strong>not</strong> collect unrelated sensitive personal information.</p>

      <h2>2. Google Sign-In Data Use</h2>
      <p>When you choose "Sign in with Google", we request only the basic <code>openid</code>, <code>profile</code> and <code>email</code> scopes to obtain your unique ID, name, avatar and email address to create or link your account. Our use of Google data complies with the Google API Services User Data Policy, including the Limited Use requirements:</p>
      <ul>
        <li>Google data is used only to provide the sign-in and account features of the Service;</li>
        <li>It is not used for advertising, credit assessment or any unrelated purpose;</li>
        <li>It is not sold or transferred to third parties except as necessary to provide the Service, with your consent, or as required by law;</li>
        <li>It is not used to train general-purpose AI models.</li>
      </ul>
      <p>You can revoke access anytime under Google Account → Security → Third-party access.</p>

      <h2>3. How We Use Data</h2>
      <ul>
        <li>To provide, maintain and improve the email service;</li>
        <li>To verify identity and protect account and system security;</li>
        <li>To push email notifications to channels you configure (Telegram, Webhook, other mailboxes) when enabled;</li>
        <li>To respond to your support requests.</li>
      </ul>
      <p>We do not sell your personal information or use it for unrelated advertising.</p>

      <h2>4. Sharing and Disclosure</h2>
      <ul>
        <li><strong>With your explicit consent;</strong></li>
        <li><strong>As needed to deliver email:</strong> e.g. via an email provider (such as Resend) or Cloudflare Email Sending;</li>
        <li><strong>Infrastructure providers:</strong> data is stored in Cloudflare databases and object storage; Cloudflare processes data as our processor under our instructions;</li>
        <li><strong>Legal requirements:</strong> as required by law or lawful authority.</li>
      </ul>

      <h2>5. Storage and Protection</h2>
      <p>Your data is stored in Cloudflare D1, KV and R2, transmitted over HTTPS/TLS. Passwords are stored as salted hashes. We apply reasonable technical and organizational safeguards, though no internet transmission or electronic storage can be guaranteed absolutely secure.</p>

      <h2>6. Retention</h2>
      <ul>
        <li>Account and email data are kept while your account exists, until you delete it or close the account;</li>
        <li>If you enable auto-clean, emails older than the configured number of days are automatically deleted;</li>
        <li>Security logs are kept for a reasonable period needed for auditing and protection;</li>
        <li>After account closure we delete or anonymize your personal data, except where retention is required by law.</li>
      </ul>

      <h2>7. Your Rights</h2>
      <ul>
        <li><strong>Access & correction:</strong> view and edit account info in personal settings;</li>
        <li><strong>Deletion:</strong> delete emails/attachments, or close your account to remove all data;</li>
        <li><strong>Withdraw consent:</strong> revoke third-party sign-in, disable notifications;</li>
        <li><strong>Obtain a copy / ask questions:</strong> contact us below.</li>
      </ul>

      <h2>8. Cookies and Local Storage</h2>
      <p>We use browser localStorage to keep your login token and UI preferences. We do not use third-party advertising tracking cookies.</p>

      <h2>9. Children's Privacy</h2>
      <p>The Service is not directed to children under 13. We do not knowingly collect children's personal information. Contact us to remove any such data.</p>

      <h2>10. Changes</h2>
      <p>We may update this policy and will post changes here with a revised "Last updated" date. Significant changes will be notified appropriately. Continued use constitutes acceptance.</p>

      <h2>11. Contact</h2>
      <p>For privacy questions or rights requests, contact: <a href="mailto:admin@gzmail.de5.net">admin@gzmail.de5.net</a></p>
    </section>

  </div>
</div>
</body>
</html>`;

export default privacyPolicyHtml;
