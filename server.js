const http = require('node:http');
const response = (url) => url === '/health' ? {status:'ok'} : {app:process.env.APP_NAME || 'Helpdesk', tickets:3};
if (require.main === module) http.createServer((req,res)=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(response(req.url)));}).listen(Number(process.env.PORT || 3000),process.env.HOST || '127.0.0.1');
module.exports = {response};
