/* 照片 + 標題 → 貼文圖。菜照原樣，只裁切、調光、排字。瀏覽器和測試共用同一份 */
const ART={
 f:{pour:[.56,.5],duo:[.42,.5],sprout:[.5,.42],mush:[.46,.2],red:[.52,.5],volcano:[.5,.5],rice:[.5,.5],table:[.55,.8],sign:[.8,.55],cat:[.46,.42],cat2:[.5,.42]},
 l:{pour:['top','note','side','foot'],duo:['top','note','foot','band'],sprout:['foot','band','note'],mush:['foot','note','band'],red:['band','note','foot'],volcano:['top','foot','note'],rice:['note','foot','band'],table:['top','note','band'],sign:['left','top'],cat:['note','foot','band'],cat2:['note','foot','band']},
 n:{top:'標題在上',foot:'標題在下',note:'留白卡片',band:'紅底標題',side:'直排標題',left:'標題靠左'},
 INK:'#17120f',GOLD:'#e2b878',RED:'#a5301f',CR:'#f4ecdf',
 SF:'RF,"Songti TC","Noto Serif TC",serif',SS:'"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',
 /* 同一張照片的不同取景：左右位置、上下位置、放大 */
 c:{pour:[[.56,.5,1],[.6,.38,1.35],[.5,.72,1.5],[.4,.6,1.15]],duo:[[.42,.5,1],[.5,.62,1.45],[.3,.72,1.3],[.62,.3,1.25],[.46,.4,1.15]],sprout:[[.5,.42,1],[.45,.4,1.3]],mush:[[.46,.2,1],[.45,.3,1.35],[.5,.4,1.1]],red:[[.52,.5,1],[.62,.5,1.25],[.42,.6,1.2]],volcano:[[.5,.5,1],[.5,.62,1.35],[.5,.55,1.15]],rice:[[.5,.5,1],[.55,.4,1.35],[.45,.75,1.3]],table:[[.55,.8,1],[.35,.75,1.45],[.72,.8,1.5]],sign:[[.8,.55,1],[.85,.52,1.3]],cat:[[.46,.42,1],[.42,.3,1.6]],cat2:[[.5,.42,1],[.58,.36,1.4]]},
 cover(g,im,x,y,w,h,f){const s=Math.max(w/im.width,h/im.height)*(f[2]||1),sw=w/s,sh=h/s;g.drawImage(im,Math.max(0,Math.min(im.width-sw,im.width*f[0]-sw/2)),Math.max(0,Math.min(im.height-sh,im.height*f[1]-sh/2)),sw,sh,x,y,w,h)},
 grad(g,x,y,w,h,a,b,v=1){const q=v?g.createLinearGradient(0,y,0,y+h):g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,`rgba(23,18,15,${a})`);q.addColorStop(1,`rgba(23,18,15,${b})`);g.fillStyle=q;g.fillRect(x,y,w,h)},
 tx(g,t,x,y,s,c,al='left',sp=2,sf=1){g.font=sf?`900 ${s}px ${ART.SF}`:`500 ${s}px ${ART.SS}`;g.fillStyle=c;g.textBaseline='alphabetic';if('letterSpacing' in g)g.letterSpacing=sp+'px';g.textAlign='left';const w=g.measureText(t).width-sp;g.fillText(t,al==='center'?x-w/2:al==='right'?x-w:x,y);return w},
 fit(g,L,s,max,sp){for(;s>50;s-=4){g.font=`900 ${s}px ${ART.SF}`;if('letterSpacing' in g)g.letterSpacing=sp+'px';if(Math.max(...L.map(t=>g.measureText(t).width))<=max)break}return s},
 draw(g,W,im,o){/* o: photo, lay, title, sub */
  const A=ART,k=W/1080,f=o.crop||A.f[o.photo]||[.5,.5],L=(o.title||'').split('\n').slice(0,3),sub=o.sub||'';o={...o};if(o.lay==='side'&&/[\w ]/.test(o.title))o.lay='foot';g.save();g.scale(k,k);g.fillStyle=A.INK;g.fillRect(0,0,1080,1350);
  const lines=(x,y,s,c,al)=>{s=A.fit(g,L,s,al==='center'?960:1080-x-60,4);L.forEach((t,i)=>A.tx(g,t,x,y+s*.88+i*s*1.26,s,c,al,4));return y+L.length*s*1.26};
  if(o.lay==='top'){A.cover(g,im,0,0,1080,1350,f);A.grad(g,0,0,1080,430,.94,.80);A.grad(g,0,430,1080,330,.80,0);A.grad(g,0,1000,1080,350,0,.35);const y=lines(540,84,126,'#fbf6ee','center');A.tx(g,sub,540,y+46,38,A.GOLD,'center',6,0)}
  else if(o.lay==='left'){A.cover(g,im,0,0,1080,1350,f);A.grad(g,0,0,760,1350,.75,0,0);const y=lines(76,140,118,'#fbf6ee');A.tx(g,sub,80,y+52,36,A.GOLD,'left',3,0)}
  else if(o.lay==='foot'){A.cover(g,im,0,0,1080,1350,f);A.grad(g,0,560,1080,790,0,.96);const s=A.fit(g,L,122,930,4),y=1350-150-L.length*s*1.26;L.forEach((t,i)=>A.tx(g,t,76,y+s*.88+i*s*1.26,s,'#fbf6ee','left',4));A.tx(g,sub,80,1350-92,38,A.GOLD,'left',4,0)}
  else if(o.lay==='note'){const h=L.length>1?470:350;g.fillStyle=A.CR;g.fillRect(0,0,1080,1350);A.cover(g,im,0,0,1080,1350-h,f);const y=lines(76,1350-h+50,106,A.INK);A.tx(g,sub,80,y+44,35,'#7a6b58','left',3,0)}
  else if(o.lay==='band'){const h=L.length>1?450:320;g.fillStyle=A.RED;g.fillRect(0,0,1080,1350);A.cover(g,im,0,h,1080,1350-h,f);const y=lines(540,54,112,'#fbf6ee','center');A.tx(g,sub,540,y+40,35,'#f7dfc0','center',4,0)}
  else{A.cover(g,im,0,0,1080,1350,[Math.max(0,f[0]-.14),f[1],f[2]]);A.grad(g,540,0,540,1350,0,.82,0);A.grad(g,0,1000,1080,350,0,.6);const s=118;L.forEach((t,i)=>[...t].forEach((c,n)=>A.tx(g,c,960-i*158,190+n*s*1.17,s,'#fbf6ee','center',0)));A.tx(g,sub,76,1262,36,A.GOLD,'left',4,0)}
  g.restore()}
};
if(typeof module!=='undefined')module.exports=ART;
