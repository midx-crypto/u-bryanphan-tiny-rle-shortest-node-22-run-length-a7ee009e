f=require('fs'),n=f.readdirSync('/input')[0],f.writeFileSync('/output/'+n.replace(/..$/,'out'),f.readFileSync('/input/'+n,'utf8').replace(/\d+\n|(.)\1*/g,(a,b)=>b?a.length+b:''))
