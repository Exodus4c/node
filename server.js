const http=require("http");

const server = http.createServer((req,res)=>{
    const {method,url,headers}=req;
    console.log("Method:", method);
    console.log("Path", url);
    console.log("Headers:",headers);
    res.end("The server works")
});
const PORT=3000;
server.listen(PORT,()=>{console.log(`server runing on http://localhost:${PORT}`)}); 
