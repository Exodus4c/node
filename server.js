const http=require("http");

const server = http.createServer((req,res)=>{
    console.log("Method:", req.method);
    console.log("Path",req.url);
    console.log("Headers:",req.headers);
    res.end("The server works")
});
const PORT=3000;
server.listen(PORT,()=>{console.log(`server runing on http://localhost:${PORT}`)});