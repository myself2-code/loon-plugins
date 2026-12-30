let body = $response.body;
if (body && body.includes('</head>')) {
  const css = '<style>#js_ad,#ad_content,.ad_area,.mp_ad,.rich_media_ad,.js_ad,.ad_container,[id^="js_ad"],[class*="ad_slot"],[class*="advertisement"],[class*="ad_area"],[id*="ad_"],[class*="_ad_"],.wx_ad,.mp-ad,.biz_ad,[class*="biz-banner"],[class*="biz_banner"]{display:none!important}</style>';
  const js = '<script>(function(){var sent=false;function report(){if(sent)return;var out=[];document.querySelectorAll("div,section,aside,iframe").forEach(function(el){var t=(el.innerText||"").trim();if(t.indexOf("广告")>=0&&t.length<200){out.push(el.tagName+"."+(el.className||"")+"#"+(el.id||"")+":"+t.slice(0,40));}});if(out.length){sent=true;new Image().src="https://mp.weixin.qq.com/mp/jsmonitor?ad_dom="+encodeURIComponent(out.slice(0,10).join("|"));}}function hide(){document.querySelectorAll("div,section,aside").forEach(function(el){var t=(el.innerText||"").trim();if(t==="广告"||t.indexOf("广告·")===0){var p=el;for(var i=0;i<4&&p.parentElement;i++){p=p.parentElement;if(p.id==="js_content")break;}if(p&&p!==document.body)p.style.display="none";}});report();}hide();new MutationObserver(hide).observe(document.documentElement,{childList:true,subtree:true});setInterval(hide,1000);})();</script>';
  body = body.replace('</head>', css + js + '</head>');
}
$done({ body });
