import * as T from './three.module.js'
const all=[{"id":0,"hash":"#project/sea-stones","title":"Морские камушки","meta":"Анадырь, 2022","src":"media/work4.webp","photos":["media/work4.webp","media/work5.webp","media/work6.webp","media/work7.webp","media/work8.webp"],"type":"Пятиэтажный дом"},{"id":8,"hash":"#project/dushi-ne-chayu-ivanovo","title":"Души не чаю","meta":"Иваново, 2023","src":"media/work49.webp","photos":["media/work48.webp","media/work49.webp","media/work50.webp","media/work51.webp","media/work52.webp","media/work53.webp"],"type":"Панельная ограда"},{"id":3,"hash":"#project/mayak","title":"Маяк","meta":"Екатеринбург, 2025","src":"media/work73.jpg","photos":["media/work20.webp","media/work21.webp","media/work22.webp","media/work23.webp","media/work24.webp","media/work73.jpg"],"type":"Восьмигранная башня"},{"id":5,"hash":"#project/wooden-idols","title":"Деревянные идолы","meta":"Екатеринбург, 2022","src":"media/work29.webp","photos":["media/work29.webp","media/work30.webp","media/work31.webp","media/work32.webp","media/work33.webp","media/work34.webp","media/work35.webp"],"type":"Четыре резных столба"},{"id":4,"hash":"#project/moroshka","title":"Морошка","meta":"Анадырь, 2022","src":"media/work27.webp","photos":["media/work27.webp","media/work26.webp","media/work25.webp","media/work28.webp"],"type":"Торец жилого дома"},{"id":1,"hash":"#project/july","title":"Июль","meta":"Екатеринбург, 2021","src":"media/work9.webp","photos":["media/work9.webp","media/work10.webp","media/work11.webp","media/work12.webp","media/work13.webp"],"type":"Троллейбус"},{"id":6,"hash":"#project/neighbors","title":"Соседи","meta":"Екатеринбург, 2020","src":"media/work36.webp","photos":["media/work36.webp","media/work37.webp","media/work38.webp","media/work39.webp","media/work40.webp","media/work41.webp","media/work42.webp"],"type":"Дом с фронтоном"},{"id":19,"hash":"#project/shiva-and-his-tiger","title":"Шива и его тигр","meta":"Екатеринбург, 2020","src":"media/shiva-and-his-tiger-1.webp","photos":["media/shiva-and-his-tiger-1.webp","media/shiva-and-his-tiger-2.webp","media/shiva-and-his-tiger-3.webp","media/shiva-and-his-tiger-4.webp"],"type":"Интерьер"},{"id":20,"hash":"#project/cat-in-the-grass","title":"Кошка в высокой траве","meta":"Екатеринбург, 2019","src":"media/cat-in-the-grass-1.webp","photos":["media/cat-in-the-grass-1.webp","media/cat-in-the-grass-2.webp","media/cat-in-the-grass-3.webp","media/cat-in-the-grass-4.webp"],"type":"Дом с двускатной крышей"},{"id":21,"hash":"#project/to-grow","title":"Растить","meta":"Альметьевск, 2018","src":"media/to-grow-1.webp","photos":["media/to-grow-1.webp","media/to-grow-2.webp"],"type":"Торец дома"},{"id":7,"hash":"#project/dushi-ne-chayu-yaroslavl","title":"Души не чаю","meta":"Ярославль, 2023","src":"media/work44.webp","photos":["media/work43.webp","media/work44.webp","media/work45.webp","media/work46.webp","media/work47.webp"],"type":"Длинный фасад"},{"id":2,"hash":"#project/moon-cycle","title":"Цикл Луны","meta":"Певек, 2022","src":"media/work15.webp","photos":["media/work15.webp","media/work14.webp","media/work16.webp","media/work17.webp","media/work18.webp","media/work19.webp"],"type":"Три дома"},{"id":9,"hash":"#project/dushi-ne-chayu-vologda","title":"Души не чаю","meta":"Вологда, 2023","src":"media/work55.webp","photos":["media/work54.webp","media/work55.webp","media/work56.webp","media/work57.webp","media/work58.webp","media/work59.webp","media/work60.webp","media/work61.webp"],"type":"Набережная"},{"id":18,"hash":"#project/anadyr-hare","title":"Розовый заяц","meta":"Анадырь, 2022","src":"media/anadyr-2022-3.jpg","photos":["media/anadyr-2022-3.jpg"],"type":"Труба"},{"id":16,"hash":"#project/anadyr-dog","title":"Красная собака","meta":"Анадырь, 2022","src":"media/anadyr-2022-1.jpg","photos":["media/anadyr-2022-1.jpg"],"type":"Камень"},{"id":17,"hash":"#project/anadyr-hares","title":"Три зайца","meta":"Анадырь, 2022","src":"media/anadyr-2022-2.jpg","photos":["media/anadyr-2022-2.jpg"],"type":"Резервуар"},{"id":22,"hash":"#project/domestication-of-foxes","title":"Доместикация лис","meta":"Новосибирск, 2017","src":"media/domestication-of-foxes-1.webp","photos":["media/domestication-of-foxes-1.webp","media/domestication-of-foxes-2.webp"],"type":"Кирпичная стена"},{"id":100,"title":"Синий кот","src":"media/relief-blue.webp","hash":"#shop/cat","meta":"Барельеф","type":"Витрина"},{"id":101,"title":"Белый кот I","src":"media/relief-white.webp","hash":"#shop/white-cat-1","meta":"Барельеф","type":"Витрина"},{"id":102,"title":"Белый кот II","src":"media/relief-ivory.webp","hash":"#shop/white-cat-2","meta":"Барельеф","type":"Витрина"},{"id":103,"title":"Кулак-роза","src":"media/relief-fist.webp","hash":"#shop/rose-fist","meta":"Барельеф","type":"Витрина"},{"id":104,"title":"Волчок","src":"media/print-3966-s.webp","hash":"#shop/3966","meta":"Принт","type":"Витрина"},{"id":105,"title":"Сова","src":"media/print-3929-s.webp","hash":"#shop/3929","meta":"Принт","type":"Витрина"},{"id":106,"title":"Бородатая леди и ребята","src":"media/print-3946-s.webp","hash":"#shop/3946","meta":"Принт","type":"Витрина"},{"id":107,"title":"Пипа на моцике","src":"media/print-3958-s.webp","hash":"#shop/3958","meta":"Принт","type":"Витрина"},{"id":108,"title":"Птица в ветвях","src":"media/print-3935-s.webp","hash":"#shop/3935","meta":"Принт","type":"Витрина"},{"id":109,"title":"Пиратская борода","src":"media/print-3923-s.webp","hash":"#shop/3923","meta":"Принт","type":"Витрина"},{"id":110,"title":"Пума зевает","src":"media/print-3971-s.webp","hash":"#shop/3971","meta":"Принт","type":"Витрина"},{"id":111,"title":"Пирамида зверей","src":"media/print-3963-s.webp","hash":"#shop/3963","meta":"Принт","type":"Витрина"},{"id":112,"title":"Медведь с якорем","src":"media/print-3943-s.webp","hash":"#shop/3943","meta":"Принт","type":"Витрина"},{"id":113,"title":"Заросли","src":"media/print-3918-s.webp","hash":"#shop/3918","meta":"Принт","type":"Витрина"},{"id":114,"title":"Север","src":"media/held-north.webp","hash":"#shop/north","meta":"Стикерпак","type":"Витрина"},{"id":115,"title":"Компания","src":"media/held-friends.webp","hash":"#shop/friends","meta":"Стикерпак","type":"Витрина"}], paths={"4":"media/work4.webp","9":"media/work9.webp","10":"media/work10.webp","11":"media/work11.webp","12":"media/work12.webp","13":"media/work13.webp","14":"media/work14.webp","15":"media/work15.webp","16":"media/work16.webp","21":"media/work21.webp","23":"media/work23.webp","27":"media/work27.webp","34":"media/work34.webp","36":"media/work36.webp","43":"media/work43.webp","48":"media/work48.webp","49":"media/work49.webp","53":"media/work53.webp","54":"media/work54.webp","55":"media/work55.webp","60":"media/work60.webp","73":"media/work73.jpg","shiva-and-his-tiger-1":"media/shiva-and-his-tiger-1.webp","cat-in-the-grass-1":"media/cat-in-the-grass-1.webp","to-grow-2":"media/to-grow-2.webp","domestication-of-foxes-1":"media/domestication-of-foxes-1.webp","anadyr-2022-1":"media/anadyr-2022-1.jpg","anadyr-2022-2":"media/anadyr-2022-2.jpg","anadyr-2022-3":"media/anadyr-2022-3.jpg"};
const $=q=>document.querySelector(q),pi=Math.PI,{sin,cos}=Math,mobile=true,solid=()=>{},pair=location.search.includes('pair')
const route=pair?all.slice(0,2):all, count=route.length

let seed=304,rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const canvas=$('canvas'),range=$('input'),motion=matchMedia('(prefers-reduced-motion: reduce)')
for(const [i,n] of route.entries()){
 let a=document.createElement('a');a.href=n.hash;a.innerHTML='<img loading="lazy" alt="" src="'+n.src+'">'+n.title+'<small>'+n.meta+'</small>'
 a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();go(i,true);window.scrollTo(0,0);canvas.focus({preventScroll:true})}
 $(n.id>=100?'#shop':'#works').append(a)
}
$('#store').hidden=count<=17
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(29,1,.13,540)
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75))
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const sun=new T.DirectionalLight(0xfff0d7,2.25)
scene.add(new T.HemisphereLight(0xfffaff,0xe6d9cd,1.86),sun,sun.target)
sun.castShadow=true;sun.shadow.mapSize.setScalar(innerWidth<740?768:1536)
sun.shadow.normalBias=.021;sun.shadow.bias=-.0002
const loader=new T.TextureLoader(),cache={},art={}
let group=scene,ready=false,queued=false
function tex(n){if(cache[n])return cache[n]
 let t=loader.load(paths[n]||'media/'+n+'.webp',draw)
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping
 return cache[n]=t
}
function mat(color,n,opt={}){return new T.MeshLambertMaterial({color,map:n?tex(n):null,...opt})}
function tile(n){return art[n]??=new T.MeshBasicMaterial({map:tex(n)})}
function zone(x,z,a,fn){let prev=group;group=new T.Group();prev.add(group);group.position.set(x,0,z);group.rotation.y=a;fn();group=prev}
function mesh(g,m,x=0,y=0,z=0,a=0){const obj=new T.Mesh(g,m);obj.position.set(x,y,z);obj.rotation.y=a;group.add(obj);obj.castShadow=!m.transparent;obj.receiveShadow=!m.isMeshBasicMaterial;return obj}
function box(m,x,y,z,w,h,d,k=0,a=0){let g=new T.BoxGeometry(w,h,d)
 if(k&&m.map){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(i<8?d:w)/k,uv.getY(i)*(i>=8&&i<16?d:h)/k)}
 return mesh(g,m,x,y,z,a)}
function cyl(m,x,y,z,r,h,R=r,n=16){return mesh(new T.CylinderGeometry(r,R,h,n),m,x,y,z)}
const white=mat(0xfff8ea,'plastered_wall'),cream=mat(0xfff9e8),steel=mat(0x454947),glass=mat(0x65818b),black=mat(0x273337),wood=mat(0xc28b60,'wood_table_001'),concrete=mat(0xe4ddcc,'concrete_wall_004'),brick=mat(0xfff1de,'red_brick_03'),moss=mat(0xfff7e6,'rock_moss_set_01_diff_1k'),blue=mat(0x00bad2),ivory=cream,bark=mat(0xfff8ea,'pine_tree_01_bark_diff_1k'),bole=mat(0xfff8ea,'pine_tree_01_trunk_a_diff_1k')
async function loadLand(){
 const file=mobile?'land-m.bin':'land.bin';
 const res=await fetch('./'+file);if(!res.ok)throw Error('Missing local landscape file');
 const data=await res.arrayBuffer(),dv=new DataView(data);let offset=0,all=[];
 while(offset<data.byteLength){
 const n=dv.getUint32(offset,true),k=dv.getUint32(offset+4,true);offset+=8;
 const p=new Float32Array(n*3),uv=new Float32Array(n*2),nr=new Float32Array(n*3);
 for(let i=0;i<n;i++,offset+=14){
 for(let j=0;j<3;j++){p[i*3+j]=dv.getInt16(offset+2*j,true)/1450;nr[i*3+j]=dv.getInt8(offset+6+j)/127}
 for(let j=0;j<2;j++)uv[i*2+j]=1*(j===1)-dv.getInt16(offset+10+2*j,true)/2048*(j===1?1:-1)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(nr,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));
 g.setIndex(new T.BufferAttribute(new Uint16Array(data,offset,k),1));offset+=k*2;all.push(g)
 }return all
}
function model(i,m,x,y,z,sx,sy=sx,sz=sx,a=0){let g=models[i].clone();g.scale(sx,sy,sz);mesh(g,m,x,y,z,a)}
function photo(id,w,h,x,y,z,pts,H,a=0){
 const g=new T.PlaneGeometry(w,h,12,16),uv=g.attributes.uv;
 for(let i=0;i<uv.count;i++){
 let u=uv.getX(i),v=1-uv.getY(i);
 let f=j=>((1-u)*pts[j]+u*pts[j+2])*(1-v)+((1-u)*pts[j+6]+u*pts[j+4])*v;
 uv.setXY(i,f(0)/600,1-f(1)/H)
 }mesh(g,tile(id),x,y,z,a)
}
function radial(){let c=document.createElement('canvas');c.width=c.height=64;let ctx=c.getContext('2d'),g=ctx.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'rgba(16,18,24,.76)');g.addColorStop(.38,'rgba(18,19,21,.45)');g.addColorStop(1,'rgba(28,25,12,0)');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false})}
const shade=radial();shade.map.colorSpace=T.SRGBColorSpace;
function shadow(x,z,w,d,y=.015){mesh(new T.PlaneGeometry(w,d).rotateX(-pi/2),shade,x,y,z)}
const cuts={14:[[95,98,490,99,521,651,73,653],800],15:[[121,130,485,130,518,666,90,668],800],16:[[105,133,481,131,516,656,89,653],800],4:[[130,121,431,59,431,428,118,426],665],27:[[203,40,446,38,453,333,199,333],400],'to-grow-2':[[0,0,600,0,600,862,0,862],900]};
const distantPines=mat(0x405148),needle=[0,1].map(t=>{
 let m=mat(0xe4f1cf,(t?'sapling':'pine')+'-leaves'+(mobile?'-m':''),{side:T.DoubleSide,alphaTest:.335,emissive:new T.Color(.24,.27,.25)});
 m.emissiveMap=m.map;return m
});

const ridgeNeedles=new T.MeshBasicMaterial({map:needle[1].map,side:T.DoubleSide,alphaTest:.29,color:0x5e6f67});
function tree(x,z,h,species=0,far=false,y0=-.06){
 const s=species?h/11.38:h/20.42,w=(species?5.5:9.3)*s,broad=.9+rnd()*.38;
 zone(x,z,rnd()*6.28,()=>{
 if(!far){
 if(!species){model(7,bark,0,y0,0,s*broad,s,s*broad);model(8,bole,0,y0,0,s*1.1,s,s*1.1)}
 else model(9,bark,0,y0,0,s*broad,s,s*broad);
 solid(0,0,.37,.37);shadow(0,0,w*1.5,w*1.3,.008);shadow(0,0,1.18,1.14,.011)
 }else{cyl(distantPines,0,h*.36+y0,0,h*.0036,h*.79,h*.015,5)}
 for(let side=0;side<2;side++)for(let layer=0;layer<3;layer++){if(far&&side===1&&layer!==1)continue;
 const extent=w*broad,g=new T.PlaneGeometry(extent,h),uv=g.attributes.uv;
 for(let j=0;j<4;j++)uv.setXY(j,(layer+uv.getX(j)*.996+.002)/3,(1-side+uv.getY(j)*.998+.001)/2);
 const dz=extent*(layer-1)*.28;
 mesh(g,z < -60?ridgeNeedles:needle[species],side?dz:0,y0+h/2,side?0:dz,side*pi/2)
 }
 })
}
function beacon(){
 solid(0,0,3.55,3.55);
 cyl(concrete,0,.135,0,2.05,.34,2.05,32);cyl(blue,0,3.35,0,1.53,6.1,1.53,40);
 for(let a of [0,pi]){
 let g=new T.CylinderGeometry(1.55,1.55,6.1,38,1,true,-pi/2,pi),uv=g.attributes.uv;
 for(let i=0;i<uv.count;i++){
 let u=uv.getX(i),v=uv.getY(i);
 let W=a===0?94:60,X=a===0?307:275,Y=a===0?355-v*350:340-v*128;
 uv.setXY(i,(X+W*sin((u-.5)*pi))/600,1-Y/400)
 }mesh(g,tile(a===0?21:23),0,3.35,0,a)}
 cyl(steel,0,6.42,0,2,.17,2,8);cyl(blue,0,7.95,0,1.96,3,1.96,8);
 for(let i=0;i<8;i++){let a=(i-.5)*pi/4;
 zone(1.82*sin(a),1.82*cos(a),a,()=>{
 let bird=[[278,189,302.3,183,302.3,235,277,240],[302.3,183,329.4,187,331,238,302.3,235]];
 let side=[[194,64,243,64,245,206,194,204],[243,64,311,64,308,205,245,206],[311,64,357,64,355,205,308,205]];
 photo(i<2?73:23,1.508,2.96,0,7.96,.008,i<2?bird[i]:side[(i-2)%3],400);
 box(cream,0,9.52,0,1.59,.094,.07);box(glass,0,10.43,0,1.53,1.76,.14);box(cream,.756,10.45,.09,.08,1.8,.077);box(cream,0,11.06,.08,1.52,.04,.05);
 box(ivory,0,11.32,.11,1.62,.086,.07);
 box(cream,0,9.73,.12,1.61,.036,.038);
 })}
 cyl(cream,0,11.43,0,2.28,.25,2.2,8);cyl(steel,0,11.76,0,.89,.45,2.28,8);
 for(let s of [-1,1])box(cream,s*.39,12.76,.06,.94,1.66,.08,0,s*.61);
 cyl(steel,0,13.69,0,.031,2.1);
 function gull(x,y,z,scale,a){
 const f=new T.Shape();f.moveTo(-1.25,.36);f.bezierCurveTo(-.75,.41,-.43,.34,-.03,.095);f.bezierCurveTo(.36,.34,.86,.35,1.27,.39);f.bezierCurveTo(1.14,.2,.77,.24,.49,.11);f.lineTo(.65,.02);f.lineTo(.31,-.02);f.quadraticCurveTo(.02,-.26,-.34,.04);f.quadraticCurveTo(-.58,.22,-1.25,.36);f.closePath();
 const g=new T.ExtrudeGeometry(f,{depth:.087,bevelSegments:1,bevelSize:.02,bevelThickness:.02,curveSegments:6});g.scale(scale,scale,scale);mesh(g,ivory,x,y,z,a)
 }
 gull(.04,14.67,.04,.95,-.22);gull(-.45,12.95,.68,.82,.22);gull(.34,13.42,.64,.78,.26);

shadow(0,0,7.5,7.5,.001)
}
function figures(){
function idol(x,z,x0,top,base,centers,widths){
 const slices=36,p=[],uv=[],ix=[],H=4.14;
 for(let j=0;j<widths.length;j++){
 const u=j/(widths.length-1),r=widths[j],y=H*(1-u),offset=(centers[j]-x0)*H/(base-top);
 for(let i=0;i<=slices;i++){
 let a=i/slices*2*pi,h=r*H/(base-top)*(1+.045*sin(a*4+j*.65));
 p.push(offset+sin(a)*h,y,cos(a)*h*.87);
 uv.push((centers[j]+sin(a)*r*.95)/600,1-(top+u*(base-top))/450);
 if(i&&j){let k=j*(slices+1)+i;ix.push(k-1,k,k-slices-2,k,k-slices-1,k-slices-2)}
 }}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();tile(34).side=T.DoubleSide;
 mesh(g,tile(34),x,0,z);shadow(x,z,2.9,2.9);shadow(x,z,1.7,1.7,.023);solid(x,z,.88,.88)
}
 idol(-3.3,-1.45,193,116,343,[192,192,192,193,194,194,194,194,195,195,195,194,194,194,195,195,194,194],[14,15,10,19,21,20,19,19,22,17,21,14,22,19,21,21,20,18]);
 idol(-1.15,.2,258,136,321,[256,253,252,253,254,254,255,255,255,256,257,258,258,258,258,258],[8,10,11,14,15,15,18,17,18,19,18,17,16,16,16,15]);
 idol(1.05,-.65,350,112,345,[349,350,351,351,350,351,351,351,350,350,350,350,350,350,350,350,350],[3,12,14,16,17,18,18,16,20,19,23,20,21,21,21,20,19]);
 idol(3.43,-1.68,403,117,330,[406,404,403,402,402,402,402,402,402,402,402,402,403,403,403,403],[8,12,18,20,19,18,17,19,21,21,20,20,17,22,23,23])
}
function pebbleModel(){const pebble="anadyr-2022-1";
 solid(0,0,2.52,2.14);
 let g=models[10].clone().rotateY(.893).scale(.824,.73,1.61).rotateX(.15);
 const xyz=g.attributes.position;
 for(let i=0;i<xyz.count;i++){
 let h=xyz.getY(i);if(h>.195)xyz.setY(i,.195+.29*(h-.195))
 }
 g.computeVertexNormals();
 mesh(g.clone(),moss,0,-.015,0);
 let face=g.clone(),uv=face.attributes.uv,p=face.attributes.position;
 for(let i=0;i<p.count;i++){
 let u=(p.getX(i)-.047)/1.49+.5,v=.5-(p.getZ(i)-.086)/1.135;
 uv.setXY(i,(90+410*u)/600,1-(646-307*v)/800)
 }
 const paint=tile(pebble);paint.transparent=true;paint.depthWrite=false;paint.polygonOffset=true;paint.polygonOffsetFactor=-1;paint.polygonOffsetUnits=-1;
 paint.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 coords = vMapUv;
 float red = sampledDiffuseColor.r - sampledDiffuseColor.g;
 float blue = sampledDiffuseColor.b - sampledDiffuseColor.g;
 
 if(coords.y<.174 || coords.y>.578 || coords.x<.142 || coords.x>.84)discard;
 float pigment=max(red,blue);
 float mask=smoothstep(.03,.126,pigment)*(1.-smoothstep(.17,.34,sampledDiffuseColor.g));
 diffuseColor.a*=mask;
 if(diffuseColor.a<.02)discard;
 
 `)
 };
 mesh(face,paint,0,0,0);
 shadow(0,0,4.2,4.1);shadow(0,0,3.8,3.1,.022);
}
function catModel(){const cat="cat-in-the-grass-1";
 box(brick,0,2.06,-4,12,4.12,8,2.6);solid(0,-4,12,8);
 photo(cat,12,4.12,0,2.06,.02,[107,209,508,207,507,339,110,347],400);
 for(let s of [-1,1]){let g=new T.BoxGeometry(6.51,.16,8.48);g.rotateZ(-s*.36);mesh(g,steel,s*3,5.19,-4)}
 let geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute([-6,4.1,0,6,4.1,0,0,6.37,0],3));
 geom.setAttribute('uv',new T.Float32BufferAttribute([107/600,1-209/400,508/600,1-207/400,306/600,1-143/400],2));geom.computeVertexNormals();mesh(geom,tile(cat));
 
for(let x of [-4.25,-1.06,1.49,3.4]){
 box(black,x,2.25,.04,.89,1.43,.04);box(glass,x,2.25,.075,.78,1.32,.028);box(steel,x,2.6,.1,.84,.042,.062);
 box(steel,x,2.25,.1,.042,1.4,.045);box(steel,x,1.52,.092,.97,.072,.16)
}
}
const models=Array(7).fill(null).concat(await loadLand())
const floor=mesh(new T.PlaneGeometry(2000,240).rotateX(-pi/2),new T.ShadowMaterial({opacity:.18}),0,-.013,-20);floor.castShadow=false;floor.receiveShadow=true
function house(n,w,h,d,rows=5){
 let top=h+.55
 box(white,0,top/2,-d/2,w,top,d,3);box(concrete,0,.26,-d/2,w+.1,.52,d+.1,2.5)
 photo(n,w,h,0,.55+h/2,.014,...cuts[n])
 for(let side of [-1,1])zone(w/2*side,-d/2,side*pi/2,()=>{
 for(let j=0;j<rows;j++){
 let y=.52+h*(j+.5)/rows
 for(let k=0;k<5;k++){
 let x=d*(k-2)/5
 box(steel,x,y,.01,1.61,1.65,.08);box(cream,x,y,.065,1.54,1.56,.082)
 for(let s of [-1,1])box(rnd()>.45?glass:black,x+s*.357,y,.115,.651,1.42,.022)
 box(cream,x,y-.8,.17,1.72,.085,.29)
 if(k===1&&j>0){box(concrete,x,y-.93,.56,2.61,.14,1.21);box(white,x,y-.56,1.14,2.59,.77,.1);box(steel,x,y-.145,1.14,2.64,.058,.15)
 for(let a of [-1,1])box(cream,x+1.24*a,y-.56,.61,.09,.75,1.12)}
 }
 box(concrete,0,y+h/rows/2,.019,d,.045,.055)
 }
 cyl(steel,d/2-.23,top/2,.09,.058,top)
 })
 box(steel,0,top+.07,-d/2,w+.34,.15,d+.38);box(concrete,0,top+.18,-d/2,w+.06,.13,d+.06,3)
 box(white,-1.7,top+.72,-d*.54,3,1,2.5);box(steel,-1.7,top+1.26,-d*.54,3.2,.1,2.7)
 for(let i=0;i<9;i++)cyl(steel,w*(i-4)/8,top+.51,-.23,.019,.55)
 box(steel,0,top+.79,-.23,w,.035,.038);cyl(steel,2.7,top+1.14,-3,.03,2.16)
 shadow(0,0,w*1.6,4);shadow(w/2,-d/2,4,d*1.65)
}
function fence(id){
 const strips=id===8?[[53,25,[7,198,590,187,590,240,7,239]],[48,7,[284,173,424,172,424,202,284,203]],[49,14,[8,149,594,148,594,241,8,241]]]:id===7?[[43,36,[47,225,581,224,581,258,47,260]]]:[[54,16,[2,174,597,167,597,246,2,250]],[60,12,[9,197,492,198,492,313,9,312]]]
 if(id===9)strips.splice(1,0,[55,4.7,[1,66,599,65,599,350,1,345]])
 const w=strips.reduce((s,n)=>s+n[1],0),d=id===7?5:.27,h=id===7?2.45:2.27
 box(concrete,0,h/2,-d/2,w,h,d,2)
 let dx=-w/2
 for(let [n,len,uv] of strips){photo(n,len,h-.14,dx+len/2,h/2+.03,.02,uv,400);dx+=len}
 box(id===7?steel:concrete,0,h+.04,-d/2,w+.16,.12,d+.19,2)
 for(let i=0;i<=Math.round(w/2);i++){let x=i*w/Math.round(w/2)-w/2;box(id===8?concrete:steel,x,h/2,.03,id===8?.064:.02,h,.063)
 if(id===9)box(steel,x,h+.5,0,.05,.97,.05)}
 if(id===9)for(let y of [.36,.96])box(steel,0,h+y,0,w,.045,.05)
 shadow(0,.01,w*1.5,1.28)
 for(let x=0;x<w;x+=4+rnd()*3)tree(x-w/2,-d-2-rnd()*3,3+rnd()*4,1)
}
function bench(x,z){zone(x,z,0,()=>{
 for(let k=0;k<4;k++)box(wood,0,.47,k*.126,1.98,.058,.116)
 for(let k=0;k<3;k++)box(wood,0,.65+k*.126,0,1.98,.116,.058)
 for(let s of [-.79,.79]){box(steel,s,.22,.21,.065,.44,.47);box(steel,s,.66,-.05,.06,.52,.06)}
 shadow(0,.22,2.8,1.5)
})}
function lamp(x,z){cyl(steel,x,2.33,z,.032,4.66,.067);cyl(steel,x,.31,z,.09,.62,.116);box(steel,x,4.64,z+.48,.09,.09,1.06);box(steel,x,4.62,z+.98,.29,.12,.58);box(cream,x,4.55,z+.98,.23,.05,.5)}
const dims={0:[11.7,15.2],8:[46,2.4],3:[5,15],5:[8,4.3],4:[12,14.4],1:[11.8,3.6],6:[11.5,16],19:[11,5],20:[12,6.4],21:[11,15.9],7:[36,2.7],2:[38,14.3],9:[32.7,3.4],18:[6,2.1],16:[2.15,.42],17:[7,4.5],22:[7,3.5]}
let x=0
for(const [i,n] of route.entries()){
 const [w,h]=dims[n.id]||[1.4,1.82];n.w=w;n.h=h
 if(i){let prev=route[i-1];x+=(prev.w+w)/2+(i>17?.64:Math.max(7,Math.max(h,prev.h)*.92))}
 n.x=x;n.g=new T.Group();n.g.position.x=x;scene.add(n.g)
}
const asphalt=mat(0xe4e2eb,'concrete_wall_004'),paving=mat(0xfaf4e9,'pavement_03')
asphalt.emissive.set(0x706f6b);paving.emissive.set(0x938b7e)
shade.opacity=.56
const len=x+200
box(asphalt,x/2,-.127,7.3,len,.16,6.4,4);box(paving,x/2,-.04,3.06,len,.08,2.11,2.45)
for(let z of [4.08,10.45])box(cream,x/2,.013,z,len,.095,.16)
for(let i=-100;i<x+100;i+=4)box(cream,i,-.043,7.32,1.97,.012,.096)
function build(n){
 group=n.g;const {id,w,h}=n
 if(id===0){
 house(4,w,h,15)
 cyl(black,2,1.42,.18,.073,2.84)
 mesh(new T.SphereGeometry(.439,24,16),cream,2,2.85,.29)
 }
 else if([7,8,9].includes(id))fence(id)
 else custom(n)
 if(w>=5&&id!==1&&id!==18){
 tree(-w/2-2.7,-1.5,Math.min(11,h*.52+3))
 tree(-w/2-4,-3.3,Math.min(9,h*.44+2),1)
 tree(w/2+2.6,-2.4,Math.min(9,h*.47+2.5),1)
 bench(-w/2-1.6,1.65);lamp(w/2+1.1,3.49)
 }
 batch(n.g);group=scene;n.built=true
}
// Batch fixed opaque geometry with the same material for low-power devices.
function batch(root){
 const bins=new Map()
 root.updateMatrixWorld(true)
 const inv=root.matrixWorld.clone().invert()
 root.traverse(o=>{
 if(!o.isMesh||o.material.transparent||o.material.isMeshBasicMaterial||o.geometry.attributes.position.count>1000)return
 let m=o.material;if(!bins.has(m))bins.set(m,[]);bins.get(m).push(o)
 })
 for(const [m,meshes] of bins){
 if(meshes.length<3)continue
 const pos=[],uv=[],norm=[],ix=[]
 for(const o of meshes){
 let g=o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)),base=pos.length/3
 pos.push(...g.attributes.position.array);uv.push(...g.attributes.uv.array);norm.push(...g.attributes.normal.array)
 if(g.index)for(const k of g.index.array)ix.push(k+base)
 else for(let j=0;j<g.attributes.position.count;j++)ix.push(j+base)
 o.removeFromParent()
 }
 let g=new T.BufferGeometry()
 for(let [key,arr,k] of [['position',pos,3],['uv',uv,2],['normal',norm,3]])g.setAttribute(key,new T.Float32BufferAttribute(arr,k))
 g.setIndex(ix);mesh(g,m)
 }
}
function custom(n){
 const {id,w,h}=n
 switch(id){
 case 3: zone(0,-1.7,-.09,beacon);break
 case 5: figures();tree(-2,-4,7);tree(3,-5,9);tree(1,-6,8,1);break
 case 4:house(27,w,h,14);break
 case 21:house('to-grow-2',w,h,16);break
 case 2:for(let i=-1;i<=1;i++)zone(i*14,-Math.abs(i)*1.8,0,()=>house(15+i,10,13,13,4));break
 case 20:catModel();break
 case 6:{
 cuts[36]=[[291,193,394,195,395,308,291,316],450]
 house(36,w,12.7,14,4)
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([-w/2,13.25,.04,w/2,13.25,.04,.3,16.9,.04],3))
 g.setAttribute('uv',new T.Float32BufferAttribute([291/600,1-193/450,394/600,1-195/450,345/600,1-159/450],2))
 mesh(g,tile(36))
 for(let s of [-1,1])box(steel,s*w/4,15.2,-7,7.15,.22,14.4).rotation.z=-s*.56
 break}
 case 19:{
 box(wood,0,.03,-1,11,.16,5.25,2)
 box(brick,0,2.52,-3.65,11,5,.25,2)
 photo('shiva-and-his-tiger-1',9.75,4.56,0,2.45,-3.51,[12,10,514,45,513,276,14,285],411)
 box(steel,0,5,-1,11.35,.2,5.64)
 for(let s of [-1,1]){
 box(brick,s*5.42,2.5,-1,.18,4.96,5.2,2)
 for(let i=0;i<5;i++)box(wood,s*(5.48-.12*i),2.52,1.66,.08,4.93,.19)
 bench(s*3,-1.1)
 }
 for(let x of [-3,0,3]){cyl(black,x,4.64,-1.42,.022,.52);cyl(steel,x,4.27,-1.42,.116,.22,.21);cyl(cream,x,4.15,-1.42,.2,.04)}
 break}
 case 1:{
 zone(0,6.12,0,()=>{
 box(mat(0x108237),0,1.79,0,11.68,2.61,2.53)
 // Use a perspective-correct UV projection along the receding side.
 const side=new T.PlaneGeometry(11.72,2.63,72,8),uv=side.attributes.uv
 for(let i=0;i<uv.count;i++){
 let u=uv.getX(i),v=uv.getY(i),f=u/(1.36-.36*u)
 uv.setXY(i,(171+208*f)/600,1-(316-v*(113+37*f))/400)
 }
 mesh(side,tile(9),0,1.79,1.28)
 for(let j=1;j<8;j++)box(steel,j*1.465-5.86,2.49,1.29,.033,1.14,.033)
 photo(9,2.55,2.62,5.857,1.79,0,[384,155,534,161,540,313,383,317],400,pi/2)
 photo(12,2.55,2.62,-5.857,1.79,0,[144,94,320,80,322,326,135,324],400,-pi/2)
 for(let s of [-1,1]){
 for(let loc of [-3.63,2.40]){
 let x=loc
 for(let [r,d,z,m] of [[.63,.366,1.2,black],[.345,.036,1.396,steel],[.178,.044,1.419,concrete]]){
 let g=new T.CylinderGeometry(r,r,d,36).rotateX(pi/2);mesh(g,m,x,.56,s*z)
 }
 }
 let rod=box(steel,2.05,4.14,s*.53,5.88,.038,.038);rod.rotation.z=.294
 box(steel,0,5.005,s*.53,30,.015,.015)
 }
 box(cream,0,3.14,0,11.72,.1,2.6);box(steel,-1,3.35,0,4,.32,1.6);shadow(0,0,17,5,.005)
 });break}
 case 16:zone(0,0,.32,pebbleModel);break
 case 17:{
 const g=new T.CylinderGeometry(3.43,3.43,5.4,96,1,true,-pi/2,pi),uv=g.attributes.uv
 for(let i=0;i<uv.count;i++){
 let u=uv.getX(i),v=uv.getY(i)
 uv.setXY(i,(275+180*sin((u-.5)*pi))/600,1-(327+13*cos((u-.5)*pi)-299*v)/450)}
 cyl(cream,0,2.7,-3.43,3.41,5.4,3.41,96);mesh(g,tile('anadyr-2022-2'),0,2.7,-3.43,.44)
 cyl(steel,0,5.43,-3.43,3.47,.085,3.47,96)
 cyl(concrete,0,.04,-3.43,3.5,.1,3.5,96);shadow(0,0,10,2)
 break}
 case 18:{
 let g=new T.CylinderGeometry(.89,.89,5.95,64,72,true,-pi/2,pi),uv=g.attributes.uv
 for(let i=0;i<uv.count;i++){
 let u=uv.getY(i),v=uv.getX(i)
 let px=u<.41?7+791*u:u<.68?331.31+795*(u-.41):545.96+160*(u-.68)
 let lo=344-.324*px,hi=437+.069*px
 uv.setXY(i,px/600,1-(lo+(hi-lo)*(.5+.5*sin((v-.5)*pi)))/800)
 }
 g.rotateZ(-pi/2)
 const rust=mat(0x85563b,'concrete_wall_004')
 mesh(new T.CylinderGeometry(.88,.88,6,64).rotateZ(-pi/2),rust,0,1.29,-.5)
 mesh(g,tile('anadyr-2022-3'),0,1.29,-.5)
 mesh(new T.CylinderGeometry(.79,.79,.02,64).rotateZ(-pi/2),black,3,1.29,-.5)
 for(let s of [-1,1])box(concrete,s*2,.24,-.5,.72,.48,1.77,1)
 shadow(0,-.5,9,3.1)
 break}
 case 22:box(brick,0,1.81,-.24,7.31,3.62,.48,2.5);box(steel,0,3.65,-.24,7.45,.09,.65);photo('domestication-of-foxes-1',7,3.5,0,1.8,.01,[0,0,600,0,600,300,0,300],300);break
 default:{
 let mount=mat(0xfffaf0)
 box(mount,0,1.21,-.37,2.038,2.42,.52)
 box(wood,0,1.26,-.04,1.41,1.84,.151)
 box(cream,0,1.26,.04,1.36,1.79,.029)
 paths[id]=n.src
 const g=new T.PlaneGeometry(1,1),obj=mesh(g,tile(id),0,1.26,.065)
 const fit=()=>{let img=tile(id).map.image,a=img.width/img.height;obj.scale.set(Math.min(1.25,1.66*a),Math.min(1.66,1.25/a),1);draw()}
 if(tile(id).map.image)fit();else tile(id).map.onUpdate=()=>{fit();tile(id).map.onUpdate=null}
 shadow(0,0,2.5,.5)
 }
 }
}

let at=0,goal=0,active=-1,wide=false
function draw(){if(!ready||queued)return;queued=true;requestAnimationFrame(frame)}
function closest(v){return route.reduce((a,b,i)=>Math.abs(v-b.x)<Math.abs(v-route[a].x)?i:a,0)}
function caption(i){
 if(active===i)return
 active=i;let n=route[i]
 $('#title').textContent=n.title;$('#meta').textContent=n.meta
 $('#detail').href=n.src;$('#detail').textContent='Фото работы ↗'
 $('#counter').textContent=String(i+1).padStart(2,'0')+' / '+String(count).padStart(2,'0')
 $('#zoom').hidden=n.w<26
 $('#prev').disabled=!i;$('#next').disabled=i===count-1
 range.setAttribute('aria-valuetext',n.title+' · '+n.meta)
 if(location.hash!=='#index'||scrollY<30)history.replaceState(null,'',n.hash)
}
function pose(n){
 let wall=n.w>=26,stone=n.id===16,shop=n.id>=100
 let h=n.h,w=n.w,a=camera.aspect
 let v=Math.max(stone?2.99:0,h*(stone?3:shop?1.47:1.55),w*(wall&&!wide?.5:a<.8&&!wall&&h>8?1.66:n.id===19?1.52:n.id===1?1.51:1.28)/a,wall&&!wide?7:0)
 if(wall&&!wide)v=Math.min(v,n.id===2?21:10)
 return [v,h*(stone?.45:shop?.67:n.id===1?.61:.51),stone?.86:wall?.147:shop?.055:n.id===19?.063:.205,stone?.36:wall?.127:shop?.17:n.id===19?.115:n.id===1?.57:.38,n.id===1?6.12:n.id===19?-2:0,[0,4,6,21].includes(n.id)?1.67:0]
}
let tick=0
function frame(time){
 queued=false
 const dt=Math.max(.006,Math.min(.11,(time-tick)/1000))
 tick=time
 at=motion.matches||Math.abs(goal-at)<.018?goal:at+(goal-at)*(1-Math.exp(-dt*10))
 const i=closest(at),n=route[i];caption(i)
 let j=at<n.x?i-1:i+1,b=route[j]||n,t=b===n?0:Math.min(1,Math.abs((at-n.x)/(b.x-n.x)))
 if(b!==n&&!wide){
 const hold=k=>k.w>26?k.w*.39:0
 t=T.MathUtils.clamp((Math.abs(at-n.x)-hold(n))/(Math.abs(b.x-n.x)-hold(b)-hold(n)),0,1)
 }
 t=t*t*(3-2*t)
 let q=pose(n),r=pose(b)
 const [v,y,elev,yaw,z,offset]=q.map((p,k)=>p+(r[k]-p)*t)
 const d=v/(2*Math.tan(camera.fov*pi/360)),h=d*cos(elev)
 camera.position.set(at+offset+h*sin(yaw),y+d*sin(elev),z+h*cos(yaw));camera.lookAt(at+offset,y,z)
 let radius=Math.max(10,v*camera.aspect*.96+9)
 for(const k of route){
 k.g.visible=Math.abs(at-k.x)<radius+k.w*.5
 if(k.g.visible&&!k.built)build(k)
 }
 const extent=Math.max(4,Math.min(47,v*Math.max(1,camera.aspect)*.75))
 sun.position.set(at-25,37,18);sun.target.position.set(at,0,0)
 Object.assign(sun.shadow.camera,{left:-extent,right:extent,bottom:-extent,top:extent,near:.1,far:115});sun.shadow.camera.updateProjectionMatrix()
 renderer.render(scene,camera)
 range.value=goal
 if(at!==goal)draw()
}
const min=-1,max=x+Math.max(1,route.at(-1).w*.45)
range.min=min;range.max=max;range.step=.001
function move(v,instant=false){if(at===goal)tick=performance.now();goal=T.MathUtils.clamp(v,min,max);if(instant||motion.matches)at=goal;draw()}
function go(i,instant=false){wide=false;$('#zoom').textContent='Во всю длину';move(route[T.MathUtils.clamp(i,0,count-1)].x,instant)}
function step(s){go(closest(goal)+s)}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
$('#zoom').onclick=()=>{wide=!wide;$('#zoom').textContent=wide?'Приблизить':'Во всю длину';move(route[active].x,true)}
range.oninput=()=>move(+range.value,true)
range.onchange=()=>{if(route[closest(goal)].w<26)go(closest(goal))}
window.onkeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey||scrollY>innerHeight*.66)return
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}
let drag
canvas.onpointerdown=e=>{if(!e.isPrimary)return;canvas.setPointerCapture(e.pointerId);drag=[e.clientX,goal,pose(route[active])[0]*camera.aspect/canvas.clientWidth]}
canvas.onpointermove=e=>{if(drag&&e.isPrimary)move(drag[1]+(drag[0]-e.clientX)*drag[2],true)}
canvas.onpointerup=e=>{
 if(!drag||!e.isPrimary)return
 let k=closest(drag[1]),dx=drag[0]-e.clientX
 if(Math.abs(dx)>Math.min(90,canvas.clientWidth*.23)&&route[k].w<26&&closest(goal)===k)go(k+Math.sign(dx))
 else if(Math.abs(dx)>10&&route[closest(goal)].w<26)go(closest(goal))
 drag=null
}
canvas.onlostpointercapture=()=>drag=null
canvas.addEventListener('wheel',e=>{if(e.ctrlKey||(!e.shiftKey&&Math.abs(e.deltaX)<=Math.abs(e.deltaY)))return
 e.preventDefault();move(goal+(e.deltaX||e.deltaY)*(e.deltaMode===1?16:1)*pose(route[active])[0]/canvas.clientHeight)},{passive:false})
function resize(){camera.aspect=canvas.clientWidth/canvas.clientHeight;camera.updateProjectionMatrix();renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);draw()}
new ResizeObserver(resize).observe(canvas)
window.onhashchange=()=>{let idx=route.findIndex(k=>k.hash===location.hash);if(idx>=0){go(idx,true);window.scrollTo(0,0)}}
ready=true;resize();go(Math.max(0,route.findIndex(n=>n.hash===location.hash)),true)
T.DefaultLoadingManager.onLoad=()=>{$('#loading').hidden=true;draw()}
if(location.search.includes('qa'))window.inspectRoad=()=>({at,goal,active,cam:camera.position.toArray(),items:route.map(n=>[n.id,n.x,n.w,n.h]),tri:renderer.info.render.triangles,calls:renderer.info.render.calls})
