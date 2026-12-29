let body = $response.body;
if (body && body.includes('</head>')) {
  const css = '<style>#js_ad,#ad_content,.ad_area,.mp_ad,.rich_media_ad,.js_ad,.ad_container,[id^="js_ad"],[class*="ad_slot"],[class*="advertisement"]{display:none!important}</style>';
  body = body.replace('</head>', css + '</head>');
}
$done({ body });
