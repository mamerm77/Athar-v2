// Copies ../web into ./app so the Electron shell serves it (app/ is not stored in git).
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'..','web'), dst=path.join(__dirname,'..','desktop','app');
fs.rmSync(dst,{recursive:true,force:true}); fs.cpSync(src,dst,{recursive:true});
console.log('web → desktop/app copied');
