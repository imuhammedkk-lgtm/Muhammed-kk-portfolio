const https = require('https');
https.get('https://go.screenpal.com/watch/cOeoQqnZmRw', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const mp4Match = data.match(/https:\/\/[^"]*\.mp4/);
    console.log("MP4 Match:", mp4Match ? mp4Match[0] : "None");
    const iframeMatch = data.match(/<iframe[^>]*>/);
    console.log("Iframe Match:", iframeMatch ? iframeMatch[0] : "None");
  });
});
