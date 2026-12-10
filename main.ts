for(k in q=require('fs'))global[k[0]+k[6]]=q[k];
[a]=rr(p='/input/');wi(`/output/${a.slice(0,-2)}out`,(''+rl(p+a)).replace(/^.*\s+|(\S)\1*/g,(m,c)=>c?m.length+c:''))