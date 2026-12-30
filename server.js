// 302 helper: /r?to=<url> -> Location: <url>
const http = require('http');
http.createServer((req,res)=>{const u=new URL(req.url,'http://x');const to=u.searchParams.get('to')||'/';res.writeHead(302,{Location:to});res.end();}).listen(process.env.PORT||8080,()=>console.log('ready'));
