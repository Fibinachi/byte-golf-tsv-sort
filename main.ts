import{readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs'
const n=d('/input')[0],a=r('/input/'+n,'utf8').split('\n')
a.pop()
const p=s=>s.replace(/\d+/g,x=>x.replace(/^0+/,'').padStart(100,'0'))
w('/output/'+n.replace('.in','.out'),a.map(s=>[p(s.split('\t')[1]||''),s]).sort((x,y)=>(x[0]>y[0])-(x[0]<y[0])).map(x=>x[1]+'\n').join(''))
