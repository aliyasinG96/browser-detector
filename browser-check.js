(function () {
  function detectBrowser() {
    const ua = navigator.userAgent;

    // UC Browser
    if (/UCBrowser|UBrowser/i.test(ua)) {
      return { browser: 'UC Browser', allowed: true };
    }

    // Microsoft Edge
    if (/Edg\/|Edge\/|EdgA\/|EdgiOS\//.test(ua)) {
      return { browser: 'Microsoft Edge', allowed: true };
    }

    // Google Chrome（排除 Opera、Brave、Vivaldi、Yandex 等）
    if (/Chrome\//.test(ua) && !/OPR\/|Opera|SamsungBrowser|Brave|Vivaldi|YaBrowser/i.test(ua)) {
      // 检查是不是百度浏览器内核
      if (/baiduboxapp/i.test(ua) || /BIDUBrowser/i.test(ua)) {
        return { browser: 'Baidu Browser', allowed: true }; // 改成 false 可以禁止
      }
      return { browser: 'Google Chrome', allowed: true };
    }

    return { browser: 'Unsupported', allowed: false };
  }

  function blockUnsupported(result) {
    const html =
      '<div style="font-family:Arial,sans-serif;text-align:center;padding:40px;max-width:600px;margin:80px auto;border:1px solid #ddd;border-radius:8px;background:#fafafa;">' +
      '<h2 style="color:#c0392b;">Unsupported Browser</h2>' +
      '<p>This website supports the following browsers only:</p>' +
      '<ul style="list-style:none;padding:0;font-weight:bold;">' +
      '<li>Google Chrome</li>' +
      '<li>Microsoft Edge</li>' +
      '<li>UC Browser</li>' +
      '<li>Baidu Browser (optional)</li>' +
      '</ul>' +
      '<p>Detected browser: <b>' + result.browser + '</b></p>' +
      '<p>Please open this site in one of the supported browsers.</p>' +
      '</div>';

    document.body.innerHTML = html;
  }

  function run() {
    const result = detectBrowser();

    if (!result.allowed) {
      blockUnsupported(result);
    } else {
      console.log('Welcome! Detected browser:', result.browser);
    }

    window.__browserCheck = result;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();