const a=c=>c.map(n=>n.map(e=>`"${String(e).replace(/"/g,'""')}"`).join(",")).join(`\r
`);function o(c,n,e="text/csv;charset=utf-8"){const t=document.createElement("a");t.href=URL.createObjectURL(new Blob([e.startsWith("text/csv")?"\uFEFF":"",n],{type:e})),t.download=c,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}export{a as c,o as u};
