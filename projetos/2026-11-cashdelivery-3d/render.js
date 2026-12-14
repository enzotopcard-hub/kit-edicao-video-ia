const puppeteer=require('puppeteer-core');const path=require('path');const fs=require('fs');const http=require('http');
const out=path.resolve('cashdelivery-brejetuba-silent.webm');const root=path.resolve('.');const mime={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.css':'text/css'};
(async()=>{
 fs.writeFileSync(out,Buffer.alloc(0));
 const server=http.createServer((req,res)=>{const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);const file=path.resolve(root,'.'+pathname);if(!file.startsWith(root)){res.writeHead(403).end();return}fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end();return}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(data)})}).listen(8765,'127.0.0.1');
 const browser=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required','--enable-webgl','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});await page.exposeFunction('__saveChunk',b64=>fs.appendFileSync(out,Buffer.from(b64,'base64')));
 page.on('console',m=>console.log('BROWSER:',m.text()));page.on('pageerror',e=>console.error('PAGE ERROR:',e.message));
 await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'networkidle0'});await page.waitForFunction('window.__ready===true');
 await page.evaluate(async()=>{
  await document.fonts.ready;const stream=document.querySelector('#composite').captureStream(30);const recorder=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:9000000});
  recorder.ondataavailable=async e=>{if(e.data.size){const bytes=new Uint8Array(await e.data.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=32768)binary+=String.fromCharCode(...bytes.subarray(i,i+32768));await window.__saveChunk(btoa(binary))}};
  window.__recording=new Promise(resolve=>{recorder.onstop=()=>resolve(true)});recorder.start(500);const begin=performance.now(),duration=56000;
  await new Promise(resolve=>{function tick(now){const t=Math.min((now-begin)/1000,duration/1000);window.renderAt(t);if(t>=duration/1000)resolve();else requestAnimationFrame(tick)}requestAnimationFrame(tick)});
  await new Promise(r=>setTimeout(r,500));recorder.stop();
 });
 await page.evaluate(()=>window.__recording);console.log(`Saved ${out} (${fs.statSync(out).size} bytes)`);await browser.close();server.close();
})().catch(e=>{console.error(e);process.exit(1)});
