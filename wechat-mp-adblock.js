let body = $response.body;
if (body && body.includes('</head>')) {
  const css = '<style>#js_ad,#ad_content,.ad_area,.mp_ad,.rich_media_ad,.js_ad,.ad_container,[id^="js_ad"],[class*="ad_slot"],[class*="advertisement"],[class*="ad_area"],[id*="ad_"],[class*="_ad_"],.wx_ad,.mp-ad,.biz_ad,[class*="biz-banner"],[class*="biz_banner"]{display:none!important}</style>';
  const js = '<script>(function(){function hide(){document.querySelectorAll("div,section,aside").forEach(function(el){var t=(el.innerText||"").trim();if(t==="广告"||t.indexOf("广告·")===0||/广告$/.test(t)&&t.length<30){var p=el;for(var i=0;i<4&&p.parentElement;i++){p=p.parentElement;if(p.id==="js_content"||p.className.indexOf("rich_media")>=0)break;}if(p&&p!==document.body)p.style.display="none";}});}hide();new MutationObserver(hide).observe(document.documentElement,{childList:true,subtree:true});setInterval(hide,1000);})();</script>';
  body = body.replace('</head>', css + js + '</head>');
}
$done({ body });
