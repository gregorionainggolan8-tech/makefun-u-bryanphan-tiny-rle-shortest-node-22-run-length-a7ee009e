f=require('fs'),i='/input/',d=f.readdirSync(i)[0],t=f.readFileSync(i+d,'utf8')
f.writeFileSync((process.env.MAKEFUN_OUTPUT_DIR||'/output')+'/'+d.slice(0,-2)+'out',t.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
