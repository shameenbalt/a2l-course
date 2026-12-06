// Answer-length check for the question bank. Run: node quiz/check-bias.js
// A test-wise student can guess "pick the longest answer". With 4 options, the right
// answer should be the longest about 1 time in 4. This flags the bank if it's much more.
const fs=require("fs"),path=require("path");
const src=fs.readFileSync(path.join(__dirname,"questions.js"),"utf8");
const Q=new Function(src+";return Q;")();
const single=Q.filter(q=>!q.type||q.type==="single");
let longest=0,shortest=0;const flagged=[];
single.forEach(q=>{
  const L=q.o.map(o=>o.length),r=L[q.a],others=L.filter((_,k)=>k!==q.a);
  if(r>Math.max(...others)){longest++;if(r>Math.max(...others)*1.25)flagged.push(q.q)}
  if(r<Math.min(...others))shortest++;
});
let mRight=0,mWrong=0,nR=0,nW=0;
Q.filter(q=>q.type==="multi").forEach(q=>q.o.forEach((o,k)=>q.a.includes(k)?(mRight+=o.length,nR++):(mWrong+=o.length,nW++)));
const pct=n=>Math.round(100*n/single.length)+"%";
console.log(`${Q.length} questions, ${single.length} single-answer`);
console.log(`Right answer is the longest option: ${longest} (${pct(longest)}). Aim for 35% or less.`);
console.log(`Right answer is the shortest option: ${shortest} (${pct(shortest)})`);
if(nR)console.log(`Select-all: right options average ${Math.round(mRight/nR)} chars, wrong ${Math.round(mWrong/nW)}`);
if(flagged.length){console.log(`\nRight answer is 25%+ longer than every other option (fix these first):`);flagged.forEach(q=>console.log(" - "+q))}
process.exitCode=longest/single.length>0.35?1:0;
