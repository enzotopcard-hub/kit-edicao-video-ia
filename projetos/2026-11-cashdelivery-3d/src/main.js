import * as THREE from '../vendor/three.module.js';
const W=1920,H=1080,canvas=document.querySelector('#view');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});renderer.setPixelRatio(1);renderer.setSize(W,H,false);renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
const composite=document.createElement('canvas');composite.width=W;composite.height=H;composite.id='composite';composite.style.cssText='position:absolute;inset:0;width:1920px;height:1080px;z-index:20;pointer-events:none';document.querySelector('#stage').appendChild(composite);const cx=composite.getContext('2d');
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x151a1d,28,72);
const camera=new THREE.PerspectiveCamera(38,W/H,.1,120);camera.position.set(17,15,28);camera.lookAt(0,0,0);
scene.add(new THREE.HemisphereLight(0xeff5ff,0x303033,2.1));const key=new THREE.DirectionalLight(0xffe6ad,3.4);key.position.set(-10,18,9);key.castShadow=true;scene.add(key);const rim=new THREE.PointLight(0xffc928,80,30);rim.position.set(7,9,-9);scene.add(rim);
const mat=(color,rough=.75,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),mat(0x22292b));ground.rotation.x=-Math.PI/2;ground.position.y=-.14;ground.receiveShadow=true;scene.add(ground);
const grid=new THREE.GridHelper(100,50,0x3a4142,0x313738);grid.position.y=-.12;scene.add(grid);
const town=new THREE.Group();scene.add(town);
function box(parent,x,y,z,sx,sy,sz,color,edge=false){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);if(edge){const roof=new THREE.Mesh(new THREE.BoxGeometry(sx*1.05,.15,sz*1.05),mat(0xffc928));roof.position.set(x,y+sy/2+.08,z);roof.castShadow=true;parent.add(roof)}return m}
const shops=[[-8,0,-5,0xf3f1ea],[-2,0,-8,0xece7dc],[5,0,-6,0xeae6e2],[9,0,1,0xeae4d8],[-7,0,5,0xe7e5df],[0,0,5,0xeee9e0],[6,0,8,0xebe4d6]];
for(let i=0;i<shops.length;i++){const [x,y,z,c]=shops[i],h=2.8+(i%3)*.65,w=3.1+(i%2)*.5;box(town,x,h/2,z,w,h,3.1,c,true);box(town,x,h*.44,z+1.58,w*.72,h*.37,.08, i%2?0x293a40:0x36454b);box(town,x,h*.9,z+1.64,w*.72,.13,.1,0xffc928);}
// Low-poly customer and courier figures
function person(x,z,color,scale=1){const g=new THREE.Group();g.position.set(x,0,z);const body=new THREE.Mesh(new THREE.CapsuleGeometry(.22*scale,.65*scale,4,8),mat(color));body.position.y=.68*scale;body.castShadow=true;g.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.2*scale,12,8),mat(0xe2b890));head.position.y=1.25*scale;head.castShadow=true;g.add(head);town.add(g);return g}
const customer=person(2,0,0x283d4d,1.1),rider=person(-3,-1,0xffc928,1.15);box(town,-3,.62,-.35,.42,.48,.45,0x20282c);
// Delivery routes as warm luminous lines, with pulsing order nodes
function route(points){const geo=new THREE.BufferGeometry().setFromPoints(points.map(p=>new THREE.Vector3(...p)));const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color:0xffc928,transparent:true,opacity:.9}));town.add(line);return line}
const routes=[route([[-3,0.18,-1],[-3,.18,-3],[-5,.18,-3],[-5,.18,-4]]),route([[-3,.2,-1],[-1,.2,-1],[1,.2,-2],[2,.2,-3]]),route([[0,.2,1],[3,.2,2],[6,.2,4],[7,.2,6]])];
const nodes=[];for(const [x,z] of [[-5,-4],[2,-3],[7,6]]){const n=new THREE.Mesh(new THREE.SphereGeometry(.24,18,12),new THREE.MeshBasicMaterial({color:0xffce32}));n.position.set(x,.34,z);town.add(n);nodes.push(n)}
// A floating phone panel at the local hub. Its contents are a real CashDelivery screenshot.
const texLoader=new THREE.TextureLoader();let screenTexture=null;texLoader.load('./assets/lojas.jpg',t=>{screenTexture=t;});
const ui=new THREE.Group();scene.add(ui);const phoneFrame=new THREE.Mesh(new THREE.BoxGeometry(3.8,6.7,.38),mat(0x202427,.3,.35));phoneFrame.position.set(9,4,0);phoneFrame.rotation.y=-.18;ui.add(phoneFrame);const phoneFace=new THREE.Mesh(new THREE.PlaneGeometry(3.48,6.2),new THREE.MeshBasicMaterial({color:0xffffff}));phoneFace.position.set(9,4,.22);phoneFace.rotation.y=-.18;ui.add(phoneFace);
function updateScreen(){if(screenTexture){phoneFace.material.map=screenTexture;phoneFace.material.needsUpdate=true}}setTimeout(updateScreen,1000);
const el=(s)=>document.querySelector(s);const logo=el('#logo');
const screenImage=new Image();screenImage.src='./assets/lojas.jpg';
const scenes=[
 {a:0,b:5.6,ey:'BREJETUBA • ES',t:'O delivery da cidade pode estar mais conectado.',d:'Hoje, pedidos chegam pelo WhatsApp e por cardápios digitais.',cap:'BREJETUBA PEDE. O COMÉRCIO LOCAL ENTREGA.'},
 {a:5.6,b:17.4,ey:'UMA REDE LOCAL',t:'E se todo mundo pudesse se encontrar em um só lugar?',d:'Com o CashDelivery, clientes encontram as lojas locais em um só lugar.',cap:'UM SÓ LUGAR PARA PEDIR E VENDER.'},
 {a:17.4,b:30,ey:'CUSTO FIXO',t:'Mais previsibilidade para o lojista.',d:'Para o lojista, é custo fixo para participar do delivery da cidade.',cap:'CUSTO FIXO PARA O DELIVERY.'},
 {a:30,b:41.5,ey:'PEDIDO NA LOJA',t:'Pedido recebido. Impressão automática.',d:'O pedido chega à loja e pode ser impresso automaticamente, pronto para preparar.',cap:'RECEBEU. IMPRIMIU. PREPAROU.'},
 {a:41.5,b:50,ey:'SEM COMPLICAÇÃO',t:'Sua loja pronta em até dois dias.',d:'Preencha o formulário, envie uma foto do cardápio e sua loja fica pronta para vender.',cap:'FORMULÁRIO + FOTO DO CARDÁPIO.'},
 {a:41.5,b:48.5,ey:'CASHBACK',t:'Cashback para o cliente voltar.',d:'Você ainda pode oferecer cashback e incentivar o cliente a voltar.',cap:'CASH DE CASHBACK. DELIVERY PARA ENTREGAR.'},
 {a:48.5,b:56,ey:'CASHDELIVERY',t:'Brejetuba conectada pelo CashDelivery.',d:'Cadastre sua loja.',cap:'CADASTRE SUA LOJA • CASHDELIVERY'}
];
function round(x,y,w,h,r,color){cx.fillStyle=color;cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fill()}
function wrap(text,x,y,maxWidth,lineHeight,font,color){cx.font=font;cx.fillStyle=color;const words=text.split(' ');let line='',yy=y;for(const word of words){const test=line?line+' '+word:word;if(cx.measureText(test).width>maxWidth&&line){cx.fillText(line,x,yy);line=word;yy+=lineHeight}else line=test}if(line)cx.fillText(line,x,yy);return yy}
function drawComposite(t,s){cx.clearRect(0,0,W,H);const progress=Math.min(1,Math.max(0,(t-s.a)/(s.b-s.a)));const zoom=1+.035*progress;cx.save();cx.translate(W*(1-zoom)/2-12*progress,H*(1-zoom)/2);cx.scale(zoom,zoom);cx.drawImage(canvas,0,0,W,H);cx.restore();const shade=cx.createLinearGradient(0,0,1450,0);shade.addColorStop(0,'rgba(13,16,18,.93)');shade.addColorStop(.54,'rgba(13,16,18,.69)');shade.addColorStop(1,'rgba(13,16,18,.03)');cx.fillStyle=shade;cx.fillRect(0,0,W,H);const bottom=cx.createLinearGradient(0,770,0,1080);bottom.addColorStop(0,'rgba(10,12,14,0)');bottom.addColorStop(1,'rgba(10,12,14,.70)');cx.fillStyle=bottom;cx.fillRect(0,770,W,310);
 const fade=Math.min(1,Math.max(0,(t-s.a)/.3));cx.globalAlpha=fade;
 cx.fillStyle='#ffca28';cx.font='700 22px Arial';cx.letterSpacing='6px';cx.fillText(s.ey,125,245);cx.letterSpacing='0px';
 const titleY=353;const titleEnd=wrap(s.t,125,titleY,790,86,'800 78px Arial','#ffffff');wrap(s.d,125,titleEnd+52,745,43,'400 31px Arial','#d6d9da');
 round(1550,72,260,58,29,'rgba(18,21,23,.74)');cx.strokeStyle='rgba(255,255,255,.25)';cx.lineWidth=1;cx.stroke();cx.fillStyle='#e7e9e9';cx.font='700 17px Arial';cx.fillText('BREJETUBA  •  ES',1577,109);
 round(126,932,48,48,12,'#ffca28');cx.save();cx.translate(150,956);cx.rotate(-.12);cx.fillStyle='#191c1e';cx.font='900 21px Arial';cx.textAlign='center';cx.fillText('CD',0,7);cx.restore();cx.textAlign='left';cx.font='800 29px Arial';cx.fillStyle='#ffca28';cx.fillText('Cash',190,953);cx.fillStyle='#fff';cx.fillText('Delivery',190,981);cx.fillStyle='#6c7071';cx.fillRect(326,938,2,38);cx.fillStyle='#c4c9ca';cx.font='600 16px Arial';cx.fillText('DELIVERY LOCAL',351,955);cx.fillText('MAIS CONECTADO',351,978);
 if(s.a>=5.6&&s.a<17.4){round(1387,194,328,618,40,'#141719');round(1398,205,306,596,32,'#f7f7f7');if(screenImage.complete)cx.drawImage(screenImage,1408,215,286,576);round(1477,216,126,14,8,'#25282a')}
 if(s.a>=30&&s.a<41.5){round(1325,386,365,235,30,'#cfd3d4');round(1340,396,330,205,22,'#e8e9e8');round(1380,358,255,44,17,'#f5f6f4');round(1422,270,170,162,6,'#ffffff');cx.fillStyle='#25282a';cx.font='bold 17px Arial';cx.fillText('NOVO PEDIDO',1443,301);cx.fillStyle='#b9bec0';for(let i=0;i<4;i++)cx.fillRect(1440,321+i*23,128,4);cx.fillStyle='#262a2c';cx.font='16px Arial';cx.fillText('Total: R$ 42,00',1440,416);cx.fillStyle='#465256';cx.beginPath();cx.arc(1507,500,14,0,Math.PI*2);cx.fill()}
 if(s.a>=41.5&&s.a<48.5){const g=cx.createRadialGradient(1415,408,20,1500,520,170);g.addColorStop(0,'#fff4ba');g.addColorStop(.56,'#ffc928');g.addColorStop(1,'#c88a00');cx.fillStyle=g;cx.beginPath();cx.arc(1500,505,145,0,Math.PI*2);cx.fill();cx.fillStyle='#24272a';cx.font='900 48px Arial';cx.textAlign='center';cx.fillText('CASH',1500,495);cx.fillText('BACK',1500,552);cx.textAlign='left'}
 if((s.a>=5.6&&s.a<17.4)||s.a>=48.5){round(1325,844,470,62,14,'#ffca28');cx.fillStyle='#17191a';cx.font='800 19px Arial';cx.textAlign='center';cx.fillText('LOJAS  +  CLIENTES  +  DELIVERY',1560,883);cx.textAlign='left'}
 if(s.a>=48.5){round(125,706,365,64,12,'#ffca28');cx.fillStyle='#17191a';cx.font='800 24px Arial';cx.textAlign='center';cx.fillText('CADASTRE SUA LOJA',307,748);cx.textAlign='left'}
 round(260,1005,1400,58,14,'rgba(7,9,10,.88)');cx.fillStyle='#fff';cx.font='700 23px Arial';cx.textAlign='center';cx.fillText(s.cap,960,1043);cx.textAlign='left';cx.globalAlpha=1;
}
function showScene(s,t){el('#eyebrow').textContent=s.ey;el('#title').textContent=s.t;el('#body').textContent=s.d;el('#caption').textContent=s.cap;}
let lastScene=-1;window.renderAt=(t)=>{const index=scenes.findIndex(x=>t>=x.a&&t<x.b);const i=index<0?scenes.length-1:index;const s=scenes[i];showScene(s,t);if(i!==lastScene){const angle=i*.16;camera.position.set(17+Math.sin(angle)*2,14.5+(i%2)*.35,28-i*1.15);camera.lookAt(0,1.2,0);town.rotation.y=(i-3)*.025;nodes.forEach(n=>n.scale.setScalar(1));renderer.render(scene,camera);lastScene=i}ui.visible=false;drawComposite(t,s)};
window.scenes=scenes;window.renderAt(0);window.__ready=true;
