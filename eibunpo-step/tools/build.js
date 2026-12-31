// index.html と print.html の <!--units--> の 行を、units/ の ファイルに 合わせる。続けて 点検と audio.js も 行う
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
const tags=fs.readdirSync(R+'/units').filter(f=>f.endsWith('.js')).sort().map(f=>`<script src="units/${f}"></script>`).join('');
for(const h of ['index.html','print.html']){const p=R+'/'+h;fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace(/^.*<!--units-->.*$/m,()=>tags+'<!--units-->'))}
require('./build-audio.js');
