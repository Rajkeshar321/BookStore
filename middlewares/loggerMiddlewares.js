const fs=require('fs');

module.exports=function loggerMiddleware(req, res, next){
    const log=`\n[${Date.now()}]; request:[${req.method}]; path:[${req.path}]`
    fs.appendFile('log.txt', log, (err)=>{
        console.log(err);
    });
    next();
}