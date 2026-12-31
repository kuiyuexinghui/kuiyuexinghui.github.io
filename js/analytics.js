// 仅填写 Cloudflare Web Analytics 代码中的公开站点 token，留空时不请求统计服务。
(() => {
  const tokens = new Map([
    ["kuiyuexinghui.github.io", ""],
    // 确认 Pages 正式域名后，在这里添加对应的域名和 token。
  ]);
  const token = tokens.get(location.hostname);
  if (!token) return;

  const beacon = document.createElement("script");
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.dataset.cfBeacon = JSON.stringify({ token });
  document.head.appendChild(beacon);
})();
