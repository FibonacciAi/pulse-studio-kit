// Standalone campaign renderer. Pass progress in [0,1] for motion or omit it for a poster.
(() => {
  const sizes = {'1:1':[1080,1080], '4:5':[1080,1350], '9:16':[1080,1920], '16:9':[1920,1080]};
  const clamp = n => Math.max(0, Math.min(1,n));
  const ease = n => 1 - (1 - clamp(n)) ** 3;
  const clean = s => String(s ?? '').trim().replace(/\s+/g,' ');
  const color = (s, fallback) => /^#[\da-f]{6}$/i.test(s) ? s : fallback;
  const rgb = hex => hex.slice(1).match(/../g).map(n=>parseInt(n,16));
  function mix(a,b,k) {
    const blend = rgb(b);
    return '#' + rgb(a).map((x,i)=>Math.round(x+(blend[i]-x)*k).toString(16).padStart(2,'0')).join('');
  }
  function brightness(hex) {
    const [r,g,b] = rgb(hex).map(v => v/255 <= .04045 ? v/3294.6 : ((v/255+.055)/1.055)**2.4);
    return .2126*r + .7152*g + .0722*b;
  }
  const fg = hex => brightness(hex)>.18 ? '#08090b' : '#ffffff';
  const tau = Math.PI*2;

  window.drawArt = function(canvas,brand,item,ratio,image,progress) {
    const [w,h] = sizes[ratio] || sizes['1:1'];
    if (canvas.width !== w) canvas.width=w;
    if (canvas.height !== h) canvas.height=h;
    const c=canvas.getContext('2d');
    c.save();
    c.setTransform(1,0,0,1,0,0);
    c.textBaseline='alphabetic';
    c.textAlign='left';
    const wide=w>h, tall=h>1700, pad=wide?84:62;
    const bg=color(item.background,'#111215'), ink=fg(bg);
    let accent=color(item.color,color(brand.accent,'#fa5026'));
    if (Math.abs(brightness(bg)-brightness(accent))<.054) accent=mix(accent,ink,.50);
    const t=progress==null?1:clamp(progress);
    const phase=progress==null?0:t*tau;

    const rect=(x,y,a,b,col)=>{ c.fillStyle=col; c.fillRect(x,y,a,b) };
    const oval=(x,y,a,b,col,angle=0)=>{
      c.beginPath(); c.ellipse(x,y,a,b,angle,0,tau);c.fillStyle=col;c.fill();
    };
    const font=(s,bold=700,space=0,face='Arial, Helvetica, sans-serif')=>{
      c.font=bold+' '+s+'px '+face;
      c.letterSpacing=space+'px';
    };
    const measure=s=>c.measureText(s).width;
    const text=(s,x,y,col,max)=>{ c.fillStyle=col;c.fillText(s,x,y,max||w) };
    function lines(str,maxWidth) {
      let out=[], current='';
      for (const word of str.split(' ')) {
        if (current && measure(current+' '+word)>maxWidth) { out.push(current);current='' }
        if (measure(word)>maxWidth) {
          for (const char of word) {
            if (measure(current+char)>maxWidth) { out.push(current);current='' }
            current+=char;
          }
        } else current+=(current?' ':'')+word;
      }
      if (current) out.push(current);
      return out;
    }
    function fit(s,width,height,start,lead,bold,tracking) {
      for(let size=start;size>=10;size-=2) {
        font(size,bold,tracking*size);
        const rows=lines(s,width);
        if(rows.length*size*lead<=height||size<=11) return {size,rows,dy:size*lead};
      }
    }
    const name=clean(brand.name), label=clean(item.eyebrow).toUpperCase();
    rect(0,0,w,h,bg);
    // A single brand rail spans every aspect ratio.
    const rail=tall?161:wide?131:110;
    font(47,800,-2.4);
    const nameWidth=measure(name), nameScale=Math.min(1,(w-pad*2)*.41/Math.max(1,nameWidth));
    c.save();c.translate(pad,rail-33);c.scale(nameScale,nameScale);
    text(name,0,0,ink);
    c.restore();
    font(23,600,1.4,'Menlo, monospace');
    c.textAlign='right';text(label,w-pad,rail-38,ink,(w-2*pad)*.56);c.textAlign='left';
    rect(pad,rail,w-2*pad,2,mix(bg,ink,.42));
    const title=clean(item.title).slice(0,180),body=clean(item.body).slice(0,420);
    const top=rail+(wide?89:tall?80:44), titleWidth=wide?832:w-2*pad;
    const heading=fit(title,titleWidth,wide?406:tall?450:h>1100?340:278,wide?155:tall?178:152,.96,800,-.056);
    const headerEnd=top+heading.rows.length*heading.dy;
    const cta=clean(item.cta), bottom=h-(tall?164:wide?78:54);
    const by=bottom-(cta?88:0);
    const paragraph=fit(body,wide?822:w-2*pad,wide?181:tall?245:h>1100?184:146,tall?44:wide?37:36,1.23,400,-.016);
    const bodyTop=by-(cta?34:0)-paragraph.rows.length*paragraph.dy;
    const ax=wide?962:pad, ay=wide?rail+44:headerEnd+(tall?50:25);
    const aw=w-ax-pad, ah=(wide?bottom:bodyTop-(tall?55:37))-ay;
    c.save();c.translate(ax,ay);
    c.beginPath();c.rect(0,0,aw,ah);c.clip();
    const enter=ease(t*5);
    if(image?.naturalWidth && image.naturalHeight) {
      const z=Math.max(aw/image.naturalWidth,ah/image.naturalHeight)*(1+.055*(1-Math.cos(phase)));
      const iw=z*image.naturalWidth, ih=z*image.naturalHeight;
      c.drawImage(image,(aw-iw)/2,(ah-ih)/2,iw,ih);
    } else {
      // Offset ellipses produce a continuous optical ribbon.
      const base=mix(bg,ink,.10);
      rect(0,0,aw,ah,base);
      const axis=Math.min(ah,aw);
      for(let i=0;i<=54;i++){
        const k=i/54, angle=k*tau*1.15+.15+phase;
        const x=aw*(k*1.25-.12), y=ah*(.48+.23*Math.cos(angle));
        const a=axis*(.32+.17*Math.sin(angle))*(.55+.45*enter), b=axis*.57;
        const rot=-.67+.38*Math.sin(angle);
        const tint=mix(accent,ink,Math.max(0,.38*Math.cos(angle)));
        oval(x,y,a,b,tint,rot);oval(x,y,a*.928,b*.933,mix(accent,bg,.84),rot);
      }
    }
    c.restore();
    font(heading.size,800,-.056*heading.size);
    heading.rows.forEach((line,i)=>{
      const k=ease(t*6-.23*i);
      c.globalAlpha=.2+.8*k;
      text(line,pad-3,top+heading.size*.77+i*heading.dy+22*(1-k),ink,titleWidth);
    });
    c.globalAlpha=ease(t*5-.45);
    font(paragraph.size,400,-.016*paragraph.size);
    paragraph.rows.forEach((line,i)=>text(line,pad,bodyTop+paragraph.size*.81+i*paragraph.dy,ink,titleWidth));
    if(cta){
      c.globalAlpha=ease(t*5-1.18);
      font(32,700,-.8);
      const width=Math.min(titleWidth,measure(cta)+132);
      rect(pad,by,width,88,accent);
      text(cta,pad+28,by+55,fg(accent),width-108);
      const x=pad+width-45,y=by+44;
      c.beginPath();c.moveTo(x-12,y+12);c.lineTo(x+12,y-12);c.lineTo(x-12,y-12);
      c.moveTo(x+12,y-12);c.lineTo(x+12,y+12);
      c.strokeStyle=fg(accent);c.lineWidth=4;c.stroke();
    }
    c.restore();
  };
})();

