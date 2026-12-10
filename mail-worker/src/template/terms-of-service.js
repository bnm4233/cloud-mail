const termsOfServiceHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="index, follow">
<title>服务条款 / Terms of Service - 无限邮 InfiniMail</title>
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
      <h1>服务条款</h1>
      <p class="updated">最后更新：2026 年 12 月 11 日</p>
      <p>欢迎使用<strong>无限邮 InfiniMail</strong>（以下简称"本服务"）。请在注册或使用前仔细阅读本条款。一旦您注册账户或使用本服务，即表示您已阅读并同意接受本条款的约束。</p>

      <h2>1. 服务说明</h2>
      <p>本服务是一个基于 Cloudflare 的邮箱收发平台，提供邮件接收、发送、附件存储及相关管理功能。本服务按"现状"提供，我们会尽力保障稳定运行，但不承诺服务永不中断或完全无错误。</p>

      <h2>2. 账户与安全</h2>
      <ul>
        <li>您应提供真实有效的信息注册账户，并妥善保管账户密码；</li>
        <li>因您自身原因导致的账户泄露或损失，由您自行承担；</li>
        <li>您不得将账户转让、出借给他人用于违法用途。</li>
      </ul>

      <h2>3. 使用规范</h2>
      <p>您承诺不利用本服务从事以下行为：</p>
      <ul>
        <li>发送垃圾邮件、钓鱼邮件、欺诈或骚扰信息；</li>
        <li>传播违反法律法规、侵犯他人权益的内容；</li>
        <li>发送病毒、恶意代码或进行任何破坏系统安全的行为；</li>
        <li>滥用服务资源，影响其他用户正常使用。</li>
      </ul>
      <p>如发现上述行为，我们有权暂停或终止您的账户，并保留追究责任的权利。</p>

      <h2>4. 内容与知识产权</h2>
      <p>您通过本服务收发的邮件内容归您所有，您应对其合法性负责。本服务的程序、界面与相关知识产权归服务提供方所有，未经许可不得复制或用于商业用途。</p>

      <h2>5. 免责声明</h2>
      <p>本服务仅供学习交流与个人合法使用。对于因不可抗力、第三方服务故障、网络攻击或您自身操作不当造成的数据丢失或服务中断，我们不承担责任。重要数据请您自行备份。</p>

      <h2>6. 服务的变更与终止</h2>
      <p>我们有权根据运营需要调整、暂停或终止部分或全部功能，并会尽可能提前通知。您可随时注销账户以停止使用本服务。</p>

      <h2>7. 条款的修改</h2>
      <p>我们可能适时修订本条款，修订后将在本页面公布。继续使用本服务即视为接受修订后的条款。</p>

      <h2>8. 联系我们</h2>
      <p>如有任何疑问，请联系：<a href="mailto:admin@gzmail.de5.net">admin@gzmail.de5.net</a></p>
    </section>

    <hr class="divider">

    <section id="english">
      <h1>Terms of Service</h1>
      <p class="updated">Last updated: December 11, 2026</p>
      <p>Welcome to <strong>InfiniMail</strong> (the "Service"). Please read these terms carefully before registering or using the Service. By creating an account or using the Service, you agree to be bound by these terms.</p>

      <h2>1. The Service</h2>
      <p>The Service is a Cloudflare-based email platform providing email receiving, sending, attachment storage and related management features. It is provided "as is". We strive to keep it running reliably but do not guarantee uninterrupted or error-free operation.</p>

      <h2>2. Accounts and Security</h2>
      <ul>
        <li>You must register with accurate information and keep your password secure;</li>
        <li>You are responsible for any loss caused by your own account compromise;</li>
        <li>You may not transfer or lend your account for unlawful purposes.</li>
      </ul>

      <h2>3. Acceptable Use</h2>
      <p>You agree not to use the Service to:</p>
      <ul>
        <li>Send spam, phishing, fraudulent or harassing messages;</li>
        <li>Distribute content that violates laws or infringes others' rights;</li>
        <li>Transmit viruses or malicious code, or compromise system security;</li>
        <li>Abuse resources in ways that harm other users.</li>
      </ul>
      <p>We may suspend or terminate accounts involved in such behavior and reserve the right to pursue liability.</p>

      <h2>4. Content and Intellectual Property</h2>
      <p>You own the email content you send and receive and are responsible for its legality. The Service's software, interface and related intellectual property belong to the provider and may not be copied or used commercially without permission.</p>

      <h2>5. Disclaimer</h2>
      <p>The Service is for learning, communication and lawful personal use. We are not liable for data loss or interruption caused by force majeure, third-party failures, attacks or your own improper operation. Please back up important data yourself.</p>

      <h2>6. Changes and Termination</h2>
      <p>We may adjust, suspend or terminate some or all features as needed and will notify you where possible. You may delete your account at any time to stop using the Service.</p>

      <h2>7. Changes to These Terms</h2>
      <p>We may revise these terms from time to time and will post updates on this page. Continued use of the Service constitutes acceptance of the revised terms.</p>

      <h2>8. Contact</h2>
      <p>For any questions, contact: <a href="mailto:admin@gzmail.de5.net">admin@gzmail.de5.net</a></p>
    </section>

  </div>
</div>
</body>
</html>`;

export default termsOfServiceHtml;
