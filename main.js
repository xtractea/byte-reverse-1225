f=require('fs');f.writeSync(1,f.readFileSync(0,'utf8').split`
`.map(l=>[...l].reverse().join``).join`
`)