/* Generación de PDF real (jsPDF) por alumno y en lote (.zip). Usa los datos de la app. */
function pdfTxt(s){return String(s==null?'':s).replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/[^\x20-\x7E\u00A0-\u00FF\u2013\u2014\u2022]/g,'')}
function buildInformePdf(a,detail){
  const {jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4',compress:true});
  const PW=210,PH=297,M=12,CW=PW-2*M,BOT=PH-16;
  const BR=[31,78,140],MU=[90,101,128],INK=[27,37,64],LN=[90,101,128];
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  lv(a.lvl);
  const au=auto(a),miss=TOTf()-doneAll(a);
  let y=M;
  const ensure=h=>{if(y+h>BOT){doc.addPage();y=M}};
  const setC=(c)=>doc.setTextColor(c[0],c[1],c[2]);
  function heading(t){ensure(18);if(y>M+1)y+=5;doc.setFillColor(...BR);doc.roundedRect(M,y,CW,7,1.5,1.5,'F');doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.setTextColor(255,255,255);doc.text(pdfTxt(t),M+3,y+4.8);y+=9;setC(INK)}
  function para(t,sz,col,bold){doc.setFont('helvetica',bold?'bold':'normal');doc.setFontSize(sz||10);setC(col||INK);const ls=doc.splitTextToSize(pdfTxt(t),CW);const lh=(sz||10)*0.42;ensure(ls.length*lh+2);ls.forEach(l=>{doc.text(l,M,y+lh*0.8);y+=lh});y+=2}
  function chips(arr,col,empty){doc.setFont('helvetica','normal');doc.setFontSize(8.5);
    if(!arr.length){para(empty||'Sin marcas.',9,MU);return}
    let x=M;ensure(8);arr.forEach(t=>{const w=doc.getTextWidth(pdfTxt(t))+6;if(x+w>M+CW){x=M;y+=7;ensure(8)}
      doc.setDrawColor(...col);doc.setLineWidth(.35);doc.roundedRect(x,y,w,5.6,2.8,2.8,'S');setC(col);doc.text(pdfTxt(t),x+3,y+3.9);x+=w+2});y+=9;setC(INK)}
  function bar(x,yy,w,h,c,t){
    const DK=[17,17,17];let cx=x;const ks=SC.map(r=>r[0]).filter(k=>c[k]);const segs=[];
    ks.forEach(k=>{const ww=w*c[k]/t;doc.setFillColor(...hex(CLS[k]));doc.rect(cx,yy,ww,h,'F');segs.push([k,cx,ww]);cx+=ww});
    doc.setDrawColor(...DK);doc.setLineWidth(0.85);segs.forEach(([k,sx],i)=>{if(i>0)doc.line(sx,yy,sx,yy+h)});
    doc.rect(x,yy,w,h,'S');
    doc.setFont('helvetica','bold');doc.setFontSize(8.2);
    segs.forEach(([k,sx,sw])=>{let lab=k+' '+c[k];if(doc.getTextWidth(lab)+2>sw)lab=String(c[k]);if(doc.getTextWidth(lab)+1.2>sw)return;
      const tx=sx+sw/2,ty=yy+h/2+1.1;
      doc.setLineWidth(0.353);doc.setDrawColor(...DK);doc.setTextColor(255,255,255);
      doc.text(lab,tx,ty,{align:'center',renderingMode:'stroke'});
      doc.text(lab,tx,ty,{align:'center',renderingMode:'fill'})});
    doc.setFont('helvetica','normal');setC(INK)}
  const tot={L:0,ML:0,EP:0,NO:0,NT:0};IND.forEach((_,si)=>{const c=sc(a,si);SC.forEach(([k])=>tot[k]+=c[k])});
  /* ---- Página 1 ---- */
  /* Encabezado: insignia liceo (64 pt) a la izquierda, insignia SLEP (52 pt) a la derecha, textos al centro */
  const PT=0.3528,hL=64*PT,hR=52*PT,iw=(im,h)=>im?h*im.w/im.h:0,wL=iw(HDR.imgL,hL),wR=iw(HDR.imgR,hR);
  const tw=CW-Math.max(wL,hL*0.8)-Math.max(wR,hR*0.8)-8,cx=M+Math.max(wL,hL*0.8)+4+tw/2;
  const tl=[];[['Servicio Local de Educación Pública (SLEP) '+HDR.slep,16,1.3],[String(HDR.liceo).toUpperCase(),13,1.3],[HDR.dir,10,1.2]].forEach(([t,sz,k],i)=>{if(!String(t).trim())return;doc.setFont('helvetica',i<2?'bold':'normal');doc.setFontSize(sz);doc.splitTextToSize(pdfTxt(t),tw).forEach(l=>tl.push([l,sz,i<2,sz*PT*k]))});
  const th=tl.reduce((n,r)=>n+r[3],0)+2,bh=Math.max(th,hL,hR);
  if(HDR.imgL)doc.addImage(HDR.imgL.d,'PNG',M,y+(bh-hL)/2,wL,hL);
  if(HDR.imgR)doc.addImage(HDR.imgR.d,'PNG',M+CW-wR,y+(bh-hR)/2,wR,hR);
  let ty=y+(bh-th)/2;tl.forEach(([l,sz,b,lh])=>{doc.setFont('helvetica',b?'bold':'normal');doc.setFontSize(sz);setC(b?INK:[68,68,68]);doc.text(l,cx,ty+lh*0.78,{align:'center'});ty+=lh});
  y+=bh+3;doc.setDrawColor(...BR);doc.setLineWidth(.4);doc.line(M,y,M+CW,y);y+=6;
  doc.setFont('helvetica','normal');doc.setFontSize(12);setC(MU);doc.text(pdfTxt('INFORME PEDAGÓGICO DE APRENDIZAJES PARA EL HOGAR · '+a.lvl+' · 2026'),PW/2,y+3.5,{align:'center'});y+=9;
  y+=1;const rows=[['RUT',a.rut||'','Nivel',a.lvl],['Educadora',HDR.educ||'','Período','Marzo–diciembre 2026']],H=CW/2,bh2=7.5+rows.length*5.6+3;
  doc.setDrawColor(200,208,222);doc.setLineWidth(.3);doc.roundedRect(M,y,CW,bh2,2,2,'S');
  let yy=y+6;doc.setFont('helvetica','bold');doc.setFontSize(12);setC(BR);doc.text(pdfTxt(a.name),PW/2,yy,{align:'center'});yy+=7.5;
  rows.forEach(r=>{[[0,r[0],r[1]],[H,r[2],r[3]]].forEach(([dx,k,v])=>{doc.setFont('helvetica','bold');doc.setFontSize(9);setC(BR);doc.text(pdfTxt(k),M+4+dx,yy);doc.setFont('helvetica','normal');setC(INK);doc.text(pdfTxt(v),M+dx+24,yy)});yy+=5.6});y+=bh2+4;
  if(miss){doc.setFillColor(255,244,220);doc.rect(M,y,CW,7,'F');doc.setFillColor(224,168,0);doc.rect(M,y,1.2,7,'F');doc.setFont('helvetica','normal');doc.setFontSize(9);setC(INK);doc.text(pdfTxt('Faltan '+miss+' indicadores por evaluar. En el informe final aparecerán sin marca.'),M+4,y+4.6);y+=10}
  heading('Mensaje a la familia');
  para('Este informe resume los aprendizajes y avances observados durante el año en experiencias de juego, exploración, conversación, creación y vida cotidiana. No es una nota ni una comparación con otros niños y niñas.');
  heading('Resultado general por núcleo');
  IND.forEach((s,si)=>{ensure(8);const c=sc(a,si),t=s.ind.length;doc.setFont('helvetica','normal');doc.setFontSize(9);setC(INK);doc.text(pdfTxt((si+1)+'. '+s.short),M,y+3.9);
    doc.setFillColor(228,232,240);doc.rect(M+52,y,104,5.4,'F');if(t)bar(M+52,y,104,5.4,c,t);
    doc.setFontSize(8.5);setC(MU);doc.text(pdfTxt((c.L+c.ML)+' de '+t+' L/ML'),M+CW,y+3.9,{align:'right'});y+=8.2});
  y+=1;const oaTot=OAC.reduce((n,s)=>n+s.length,0),oaE=IND.reduce((n,s,si)=>n+oaEv(a,si),0);
  para('OA con evaluación: '+oaE+' de '+oaTot+' (todos los OA del nivel están incluidos en el informe cuando se evalúan sus indicadores).',8.5,MU);
  ensure(8);let lx=M;doc.setFontSize(8.5);SC.forEach(([k,n])=>{const tx=pdfTxt(k+' '+n+': '+tot[k]);const w=doc.getTextWidth(tx)+7;if(lx+w>M+CW){lx=M;y+=5}
    doc.setFillColor(...hex(CLS[k]));doc.setDrawColor(17,17,17);doc.setLineWidth(0.5);doc.rect(lx,y-0.2,3.4,2.8,'FD');setC(MU);doc.text(tx,lx+4.2,y+2.2);lx+=w+3});y+=8;
  heading('Fortalezas y avances destacados');chips(FORT.filter((t,i)=>eff(a,'f',i,au)),BR);
  heading('Aprendizajes que requieren mayor acompañamiento');chips(APOYO.filter((t,i)=>eff(a,'a',i,au)),[178,90,30]);
  /* ---- Página 2: detalle o resumen ---- */
  doc.addPage();y=M;
  doc.setFont('helvetica','normal');doc.setFontSize(8);setC(MU);doc.text(pdfTxt(detail?'INDICADORES POR NÚCLEO DE APRENDIZAJE':'RESUMEN POR NÚCLEO DE APRENDIZAJE'),PW/2,y+3,{align:'center'});y+=8;
  IND.forEach((s,si)=>{const c=sc(a,si),t=s.ind.length;
    if(si===0||IND[si-1].amb!==s.amb){ensure(16);doc.setFont('helvetica','normal');doc.setFontSize(7.5);setC(MU);doc.text(pdfTxt('ÁMBITO: '+s.amb.toUpperCase()),M,y+3);y+=5}
    ensure(detail?30:30);heading((si+1)+'. '+s.name);
    if(detail){
      const body=s.ind.map((x,ii)=>[pdfTxt((si+1)+'.'+(ii+1)+' '+x.t+(x.oa&&x.oa.length?' (OA '+x.oa.join(', ')+')':'')),'','','','','']);
      doc.autoTable({startY:y,margin:{left:M,right:M,bottom:16},tableWidth:CW,theme:'grid',
        head:[['Indicador','L','ML','EP','NO','NT']],body,rowPageBreak:'avoid',showHead:'everyPage',
        styles:{font:'helvetica',fontSize:10,cellPadding:{top:1.6,bottom:1.6,left:1.6,right:1.6},lineColor:LN,lineWidth:.3,textColor:INK,valign:'middle',minCellHeight:7},
        headStyles:{fillColor:[228,237,249],textColor:INK,fontSize:7.5,halign:'center',fontStyle:'bold'},
        columnStyles:{0:{cellWidth:CW-60,halign:'left'},1:{cellWidth:12},2:{cellWidth:12},3:{cellWidth:12},4:{cellWidth:12},5:{cellWidth:12}},
        didParseCell:d=>{if(d.section==='head'&&d.column.index===0)d.cell.styles.halign='left'},
        didDrawCell:d=>{if(d.section!=='body'||d.column.index<1)return;const x=s.ind[d.row.index],k=SC[d.column.index-1][0];if(a.sel[x.id]!==k)return;
          const cx=d.cell.x+d.cell.width/2,cy=d.cell.y+d.cell.height/2,r=2.4;doc.setFillColor(...hex(CLS[k]));doc.setDrawColor(...INK);doc.setLineWidth(.45);doc.circle(cx,cy,r,'FD');
          doc.setLineWidth(.45);doc.line(cx-1.1,cy-1.1,cx+1.1,cy+1.1);doc.line(cx-1.1,cy+1.1,cx+1.1,cy-1.1)}});
      y=doc.lastAutoTable.finalY+3;
    }else{
      const ev=c.L+c.ML+c.EP+c.NO+c.NT;ensure(14);doc.setFillColor(228,232,240);doc.rect(M,y,CW,5.4,'F');if(t)bar(M,y,CW,5.4,c,t);y+=8;
      const fr=ev?'Logra '+c.L+' de '+ev+' indicadores evaluados'+(c.ML?', '+c.ML+' medianamente logrados':'')+(c.EP?' y '+c.EP+' en proceso':'')+'.':'Sin indicadores evaluados.';
      para(fr,9);para('OA con evaluación: '+oaEv(a,si)+' de '+OAC[si].length,8.5,MU);
    }
    if(a.obs[si]){const ls=doc.splitTextToSize(pdfTxt('Observación: '+a.obs[si]),CW-6);const h=ls.length*4.4+3;ensure(h+2);doc.setFillColor(255,248,230);doc.rect(M,y,CW,h,'F');doc.setFillColor(224,168,0);doc.rect(M,y,1.2,h,'F');doc.setFont('helvetica','normal');doc.setFontSize(10);setC(INK);ls.forEach((l,i)=>doc.text(l,M+4,y+3.6+i*4.4));y+=h+3}
    y+=3});
  /* ---- Página 3 ---- */
  doc.addPage();y=M;
  heading('Recomendaciones para continuar en casa');chips(RECO.filter((t,i)=>eff(a,'r',i,au)),BR);
  heading('Observación individual de la educadora');para(a.obsG||'Sin observación.',10,a.obsG?INK:MU);
  heading('Mensaje de cierre');para('Ha sido una alegría acompañar su crecimiento y aprendizaje durante este año. Valoramos sus avances, descubrimientos y experiencias, reconociendo que cada niño y niña construye sus aprendizajes a su propio ritmo. Agradecemos a la familia la confianza y colaboración.');
  y+=40;ensure(14);doc.setDrawColor(...INK);doc.setLineWidth(.3);doc.line(M+4,y,M+CW/2-8,y);doc.line(M+CW/2+8,y,M+CW-4,y);
  [[M+(CW/2-12)/2+4,'Educadora',HDR.educ],[M+CW/2+8+(CW/2-12)/2,HDR.cargo2||'Director',HDR.firma2]].forEach(([cx,c,n])=>{
    doc.setFont('helvetica','bold');doc.setFontSize(11);const w1=doc.getTextWidth('FIRMA ');doc.setFontSize(12);const w2=doc.getTextWidth(pdfTxt(c)),x0=cx-(w1+w2)/2;setC(INK);
    doc.setFontSize(11);doc.text('FIRMA ',x0,y+4.8);doc.setFontSize(12);doc.text(pdfTxt(c),x0+w1,y+4.8);
    if(n){doc.setFont('helvetica','normal');doc.setFontSize(13);doc.text(pdfTxt(n),cx,y+10.5,{align:'center'})}});y+=18;
  para('Instrumento pedagógico, formativo e informativo. No constituye una calificación ni un diagnóstico.',7.5,MU);
  const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);doc.setFont('helvetica','normal');doc.setFontSize(8.5);setC(MU);doc.text(pdfTxt(a.name+' · '+a.lvl+' · Página '+i+' de '+n),PW/2,PH-8,{align:'center'})}
  return doc}
function pdfFileName(a,used){let b=(a.lvl+' - '+a.name).replace(/[\\/:*?"<>|]+/g,' ').replace(/\s+/g,' ').trim();let n=b,i=2;while(used.has(n.toLowerCase())){n=b+' ('+i+++')'}used.add(n.toLowerCase());return n+'.pdf'}
function saveBlob(blob,name){const u=document.createElement('a');u.href=URL.createObjectURL(blob);u.download=name;document.body.appendChild(u);u.click();setTimeout(()=>{URL.revokeObjectURL(u.href);u.remove()},2000)}
async function descargarInformes(list,detail,onProg){
  const used=new Set();
  if(list.length===1){const d=buildInformePdf(list[0],detail);saveBlob(d.output('blob'),pdfFileName(list[0],used));return 1}
  const zip=new JSZip();
  for(let i=0;i<list.length;i++){if(onProg)onProg(i,list.length);await new Promise(r=>setTimeout(r,20));
    const d=buildInformePdf(list[i],detail);zip.file(pdfFileName(list[i],used),d.output('arraybuffer'))}
  if(onProg)onProg(list.length,list.length);
  const f=new Date(),p=n=>String(n).padStart(2,'0');
  saveBlob(await zip.generateAsync({type:'blob'}),'informes-'+f.getFullYear()+p(f.getMonth()+1)+p(f.getDate())+'.zip');return list.length}
