function c(r,e=160){let t=r.replace(/\s+/g," ").trim();if(t.length<=e)return t;let n=t.lastIndexOf(" ",e-1);return t.slice(0,n>0?n:e-1).replace(/[,.;:–-]+$/,"")+"\u2026"}export{c as a};
