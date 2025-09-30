import http from 'http'
const PORT = process.env.PORT || 3000
http.createServer((req,res)=>{
  let body=''; req.on('data',c=>body+=c)
  req.on('end',()=>{
    res.setHeader('Content-Type','application/json')
    res.end(JSON.stringify({url:req.url,method:req.method,body}))
  })
}).listen(PORT,()=>console.log('Echo on http://localhost:'+PORT))
