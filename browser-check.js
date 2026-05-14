(function () {
  function detectOS(ua) {
    if (/iPhone|iPad|iPod/i.test(ua)) return '苹果';
    if (/Android/i.test(ua)) return '安卓';
    if (/Windows NT/i.test(ua)) return 'Windows';
    if (/Macintosh|Mac OS X/i.test(ua)) return 'Mac';
    if (/Linux/i.test(ua)) return 'Linux';
    return '未知';
  }

  function detectBrowser(ua) {
    // UC 浏览器
    if (/UCBrowser|UBrowser/i.test(ua)) {
      return { browser: 'UC 浏览器', allowed: true };
    }

    // Microsoft Edge
    if (/Edg\/|Edge\/|EdgA\/|EdgiOS\//.test(ua)) {
      return { browser: 'Microsoft Edge', allowed: true };
    }

    // 华为浏览器
    if (/HuaweiBrowser/i.test(ua)) {
      return { browser: '华为浏览器', allowed: true };
    }

    // 荣耀浏览器
    if (/HonorBrowser/i.test(ua)) {
      return { browser: '荣耀浏览器', allowed: true };
    }

    // 小米 / MIUI 浏览器
    if (/MiuiBrowser|XiaoMi\/MiuiBrowser/i.test(ua)) {
      return { browser: '小米（MIUI）浏览器', allowed: true };
    }

    // Oppo / HeyTap 浏览器
    if (/HeyTapBrowser|OppoBrowser/i.test(ua)) {
      return { browser: 'Oppo 浏览器', allowed: true };
    }

    // vivo 浏览器
    if (/VivoBrowser/i.test(ua)) {
      return { browser: 'vivo 浏览器', allowed: true };
    }

    // 谷歌 Chrome（排除 Opera、Brave、Vivaldi、Yandex 等）
    if (/Chrome\//.test(ua) && !/OPR\/|Opera|SamsungBrowser|Brave|Vivaldi|YaBrowser/i.test(ua)) {
      // 检查是不是百度浏览器内核
      if (/baiduboxapp/i.test(ua) || /BIDUBrowser/i.test(ua)) {
        return { browser: '百度浏览器', allowed: true }; // 改成 false 可以禁止
      }
      return { browser: '谷歌 Chrome', allowed: true };
    }

    return { browser: '不支持', allowed: false };
  }

  function detect() {
    const ua = navigator.userAgent;
    const result = detectBrowser(ua);
    return {
      os: detectOS(ua),
      browser: result.browser,
      allowed: result.allowed,
      action: result.allowed ? '允许下载' : '不允许下载',
      userAgent: ua,
    };
  }

  function blockUnsupported(result) {
    const html =
      '<div style="font-family:\'Microsoft YaHei\',Arial,sans-serif;text-align:center;padding:40px;max-width:600px;margin:80px auto;border:1px solid #ddd;border-radius:8px;background:#fafafa;">' +
      '<h2 style="color:#c0392b;">不支持的浏览器</h2>' +
      '<p>本网站仅支持以下浏览器：</p>' +
      '<ul style="list-style:none;padding:0;font-weight:bold;">' +
      '<li>谷歌 Chrome</li>' +
      '<li>Microsoft Edge</li>' +
      '<li>UC 浏览器</li>' +
      '<li>华为浏览器</li>' +
      '<li>荣耀浏览器</li>' +
      '<li>小米（MIUI）浏览器</li>' +
      '<li>Oppo 浏览器</li>' +
      '<li>vivo 浏览器</li>' +
      '<li>百度浏览器（可选）</li>' +
      '</ul>' +
      '<p>当前系统：<b>' + result.os + '</b></p>' +
      '<p>检测到的浏览器：<b>' + result.browser + '</b></p>' +
      '<p>操作：<b>' + result.action + '</b></p>' +
      '<p>请在以上任一受支持的浏览器中打开本网站。</p>' +
      '</div>';

    document.body.innerHTML = html;
  }

  function run() {
    const result = detect();

    if (!result.allowed) {
      blockUnsupported(result);
    } else {
      console.log('欢迎！检测到的浏览器：', result.browser);
    }

    window.__browserCheck = result;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
