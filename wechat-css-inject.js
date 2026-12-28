let body = $response.body;
if (body && !body.includes('ad_container_hide')) {
  body += `\n;(function(){var s=document.createElement('style');s.id='ad_container_hide';s.textContent='[class$="ad_container"],.js_ad,.advertisement{display:none!important}';(document.head||document.documentElement).appendChild(s);})();`;
}
$done({ body });
