import * as T from './three.module.js'
const all=[{"id":0,"hash":"#project/sea-stones","title":"Морские камушки","meta":"Анадырь, 2022","src":"media/work4.webp","photos":["media/work4.webp","media/work5.webp","media/work6.webp","media/work7.webp","media/work8.webp"],"type":"Пятиэтажный дом"},{"id":8,"hash":"#project/dushi-ne-chayu-ivanovo","title":"Души не чаю","meta":"Иваново, 2023","src":"media/work49.webp","photos":["media/work48.webp","media/work49.webp","media/work50.webp","media/work51.webp","media/work52.webp","media/work53.webp"],"type":"Панельная ограда"},{"id":3,"hash":"#project/mayak","title":"Маяк","meta":"Екатеринбург, 2025","src":"media/work73.jpg","photos":["media/work20.webp","media/work21.webp","media/work22.webp","media/work23.webp","media/work24.webp","media/work73.jpg"],"type":"Восьмигранная башня"},{"id":5,"hash":"#project/wooden-idols","title":"Деревянные идолы","meta":"Екатеринбург, 2022","src":"media/work29.webp","photos":["media/work29.webp","media/work30.webp","media/work31.webp","media/work32.webp","media/work33.webp","media/work34.webp","media/work35.webp"],"type":"Четыре резных столба"},{"id":4,"hash":"#project/moroshka","title":"Морошка","meta":"Анадырь, 2022","src":"media/work27.webp","photos":["media/work27.webp","media/work26.webp","media/work25.webp","media/work28.webp"],"type":"Торец жилого дома"},{"id":1,"hash":"#project/july","title":"Июль","meta":"Екатеринбург, 2021","src":"media/work9.webp","photos":["media/work9.webp","media/work10.webp","media/work11.webp","media/work12.webp","media/work13.webp"],"type":"Троллейбус"},{"id":6,"hash":"#project/neighbors","title":"Соседи","meta":"Екатеринбург, 2020","src":"media/work36.webp","photos":["media/work36.webp","media/work37.webp","media/work38.webp","media/work39.webp","media/work40.webp","media/work41.webp","media/work42.webp"],"type":"Дом с фронтоном"},{"id":19,"hash":"#project/shiva-and-his-tiger","title":"Шива и его тигр","meta":"Екатеринбург, 2020","src":"media/shiva-and-his-tiger-1.webp","photos":["media/shiva-and-his-tiger-1.webp","media/shiva-and-his-tiger-2.webp","media/shiva-and-his-tiger-3.webp","media/shiva-and-his-tiger-4.webp"],"type":"Интерьер"},{"id":20,"hash":"#project/cat-in-the-grass","title":"Кошка в высокой траве","meta":"Екатеринбург, 2019","src":"media/cat-in-the-grass-1.webp","photos":["media/cat-in-the-grass-1.webp","media/cat-in-the-grass-2.webp","media/cat-in-the-grass-3.webp","media/cat-in-the-grass-4.webp"],"type":"Дом с двускатной крышей"},{"id":21,"hash":"#project/to-grow","title":"Растить","meta":"Альметьевск, 2018","src":"media/to-grow-1.webp","photos":["media/to-grow-1.webp","media/to-grow-2.webp"],"type":"Торец дома"},{"id":7,"hash":"#project/dushi-ne-chayu-yaroslavl","title":"Души не чаю","meta":"Ярославль, 2023","src":"media/work44.webp","photos":["media/work43.webp","media/work44.webp","media/work45.webp","media/work46.webp","media/work47.webp"],"type":"Длинный фасад"},{"id":2,"hash":"#project/moon-cycle","title":"Цикл Луны","meta":"Певек, 2022","src":"media/work15.webp","photos":["media/work15.webp","media/work14.webp","media/work16.webp","media/work17.webp","media/work18.webp","media/work19.webp"],"type":"Три дома"},{"id":9,"hash":"#project/dushi-ne-chayu-vologda","title":"Души не чаю","meta":"Вологда, 2023","src":"media/work55.webp","photos":["media/work54.webp","media/work55.webp","media/work56.webp","media/work57.webp","media/work58.webp","media/work59.webp","media/work60.webp","media/work61.webp"],"type":"Набережная"},{"id":18,"hash":"#project/anadyr-hare","title":"Розовый заяц","meta":"Анадырь, 2022","src":"media/anadyr-2022-3.jpg","photos":["media/anadyr-2022-3.jpg"],"type":"Труба"},{"id":16,"hash":"#project/anadyr-dog","title":"Красная собака","meta":"Анадырь, 2022","src":"media/anadyr-2022-1.jpg","photos":["media/anadyr-2022-1.jpg"],"type":"Камень"},{"id":17,"hash":"#project/anadyr-hares","title":"Три зайца","meta":"Анадырь, 2022","src":"media/anadyr-2022-2.jpg","photos":["media/anadyr-2022-2.jpg"],"type":"Резервуар"},{"id":22,"hash":"#project/domestication-of-foxes","title":"Доместикация лис","meta":"Новосибирск, 2017","src":"media/domestication-of-foxes-1.webp","photos":["media/domestication-of-foxes-1.webp","media/domestication-of-foxes-2.webp"],"type":"Кирпичная стена"}], paths={"4":"media/work4.webp","9":"media/work9.webp","10":"media/work10.webp","11":"media/work11.webp","12":"media/work12.webp","13":"media/work13.webp","14":"media/work14.webp","15":"media/work15.webp","16":"media/work16.webp","21":"media/work21.webp","23":"media/work23.webp","27":"media/work27.webp","34":"media/work34.webp","36":"media/work36.webp","43":"media/work43.webp","48":"media/work48.webp","49":"media/work49.webp","53":"media/work53.webp","54":"media/work54.webp","55":"media/work55.webp","60":"media/work60.webp","73":"media/work73.jpg","shiva-and-his-tiger-1":"media/shiva-and-his-tiger-1.webp","cat-in-the-grass-1":"media/cat-in-the-grass-1.webp","to-grow-2":"media/to-grow-2.webp","domestication-of-foxes-1":"media/domestication-of-foxes-1.webp","anadyr-2022-1":"media/anadyr-2022-1.jpg","anadyr-2022-2":"media/anadyr-2022-2.jpg","anadyr-2022-3":"media/anadyr-2022-3.jpg"};
const windows={"4":[1.8577649,1.7540173,-0.3497823,-0.6118665],"9":[1.5841584,2.3242507,-0.4381188,-0.4523161],"12":[3.0548926,1.5622711,-0.6634845,-0.2692308],"14":[1.3101331,1.4165975,-0.1484135,-0.2514523],"15":[1.3704497,1.4602224,-0.1948608,-0.2318221],"16":[1.3733906,1.4960561,-0.1920601,-0.260298],"21":[3.0331754,1.1106771,-1.0521327,-0.1106771],"23":[3.4688347,1.4,-1.0921409,-0.1934426],"27":[2.2735346,1.3123077,-0.7353464,-0.2030769],"34":[2.1843003,1.8532819,-0.5870307,-0.4131274],"36":[5.2674897,2.6938202,-2.5102881,-0.7724719],"43":[1.1034483,8.7040816,-0.0775862,-2.9387755],"48":[4,9.4777778,-1.859375,-4.5222222],"49":[1.007081,3.8949772,-0.0055075,-1.5022831],"53":[1.0118577,6.3656716,-0.0031621,-2.4701493],"54":[1,4.3080808,0,-1.5606061],"55":[1,1.3561208,0,-0.1526232],"60":[1.2178877,3.1828358,-0.0085633,-0.6529851],"73":[9.8901099,6.2827225,-4.510989,-2.460733],"shiva-and-his-tiger-1":[1.1744966,1.4471299,-0.0151007,-0.4274924],"cat-in-the-grass-1":[1.4629049,1.8772636,-0.2497388,-0.2273642],"anadyr-2022-2":[1.6223067,1.3973799,-0.243346,-0.3260553],"anadyr-2022-3":[1.0010428,2.3272727,-0.0010428,-0.9127273]}
const $=q=>document.querySelector(q),pi=Math.PI,{sin,cos}=Math,mobile=true,solid=()=>{},pair=location.search.includes('pair')
const route=pair?all.slice(0,2):all, count=route.length

let seed=304,rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const canvas=$('canvas'),range=$('input'),motion=matchMedia('(prefers-reduced-motion: reduce)')
for(const [i,n] of route.entries()){
 let a=document.createElement('a');a.href=n.hash;a.innerHTML='<span class="thumb" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*25+'%" aria-hidden="true"></span>'+n.title+'<small>'+n.meta+'</small>'
 a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();go(i,true);window.scrollTo(0,0);canvas.focus({preventScroll:true})}
 $('#works').append(a)
}
const showIndex=()=>$('#works').style.setProperty('--thumbs','url(lite/catalog.webp)')
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){showIndex();io.disconnect()}
 })
 io.observe($('#works'))
}else showIndex()

const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(29,1,.13,540)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate=false
const sun=new T.DirectionalLight(0xfff0d7,2.25)
scene.add(new T.HemisphereLight(0xfffaff,0xe6d9cd,1.86),sun,sun.target)
sun.castShadow=true;sun.shadow.mapSize.setScalar(innerWidth<740?768:1024)
sun.shadow.normalBias=.021;sun.shadow.bias=-.0002
const loader=new T.TextureLoader(),cache={},art={}
let group=scene,ready=false,queued=false
function tex(n){if(cache[n])return cache[n]
 let t=loader.load('lite/'+n+'.webp',()=>{
  if(String(n).includes('leaves'))renderer.shadowMap.needsUpdate=true
  draw()
 })
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=paths[n]?4:2
 if(!paths[n])t.wrapS=t.wrapT=T.RepeatWrapping
 if(windows[n]){
  let [sx,sy,tx,ty]=windows[n];t.repeat.set(sx,sy);t.offset.set(tx,ty)
 }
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
 if(i){let prev=route[i-1];x+=(prev.w+w)/2+(Math.max(7,Math.max(h,prev.h)*.92))}
 n.x=x;n.g=new T.Group();n.g.position.x=x;scene.add(n.g)
}
const asphalt=mat(0xe4e2eb,'concrete_wall_004'),paving=mat(0xfaf4e9,'pavement_03')
asphalt.emissive.set(0x706f6b);paving.emissive.set(0x938b7e)
shade.opacity=.56
const len=x+200
box(asphalt,x/2,-.127,7.3,len,.16,6.4,4);box(paving,x/2,-.04,3.06,len,.08,2.11,2.45)
for(let z of [4.08,10.45])box(cream,x/2,.013,z,len,.095,.16)
const marks=new T.InstancedMesh(new T.BoxGeometry(1.97,.012,.096),cream,Math.ceil(len/4))
for(let i=0;i<marks.count;i++)marks.setMatrixAt(i,new T.Matrix4().makeTranslation(i*4-100,-.043,7.32))
marks.receiveShadow=true;scene.add(marks)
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
 let wall=n.w>=26,stone=n.id===16
 let h=n.h,w=n.w,a=camera.aspect
 let v=Math.max(stone?2.99:0,h*(stone?3:1.55),w*(wall&&!wide?.5:a<.8&&!wall&&h>8?1.66:n.id===19?1.52:n.id===1?1.51:1.28)/a,wall&&!wide?7:0)
 if(wall&&!wide)v=Math.min(v,n.id===2?21:10)
 const narrow=a<.96, bus=n.id===1, room=n.id===19
 const pitch=stone?.86:wall?.147:room?(narrow?.29:.063):bus&&narrow?.39:.205
 return [v,h*(stone?.45:bus?.61:.51),pitch,stone?.36:wall?.127:room?.115:bus?.57:.38,bus?6.12:room?-2:0,[0,4,6,21].includes(n.id)?1.67:0,bus?1:room?.75:0]
}
// Quaternius, Dog (CC0) https://poly.pizza/m/2kUk0QqpCg
// Kenney, Skateboard (CC0) https://poly.pizza/m/TyiZbm5TNL
// Foreground pass keeps the guide readable across the route's large zoom range.
function makeRider(){
 const world=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,.1,500)
 eye.position.z=200
 const {parts,bytes}={"parts":{"legFL":[160,540],"legBL":[160,540],"legFR":[160,540],"legBR":[160,540],"tail":[674,2868],"head":[1184,4092],"earR":[168,564],"earL":[168,564],"body":[168,564],"deck":[144,336],"wheelBR":[36,96],"wheelBL":[36,96],"wheelFR":[36,96],"wheelFL":[36,96]},"bytes":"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LRpbBbTxdQDP8S0MWhJbBej65wB98S0MIRFbBWf6iwAx8S0MoBBbBS/5gwAZ8S0MIRFbBWf6iwAx8S0MLRpbBWf6MQB18S0MLRqhA2f6MQB18S0M9RhbBej6GQB98S0MLRpbBWf6dQAx8S0MLRpbBWf6dQAx8S0MAAABAAIAAAADAAQAAAAFAAEABQAGAAcABQAIAAkAAQAHAAoAAgADAAAAAgABAAsAAgALAAwADQAOAA8ADQAQABEAEAANABIAEQATABQAEQAVAA0AEgAWABAAEgANAA8AEgAXABgAEgAPABcAGQAaABsAGQAbABwAGQAdAB4AGgAfACAAGgAhABsAGwAiACMAHAAkACUAHAAjACQAHAAbACMAJgAnACgAJwAmACkAJwAqACsAKAAsAC0AKAAuACYAKQAvADAAKQAqACcAKQAxAC8AMgAzADQAMgA1ADMAMgA0ADYANQA3ADgANQA5ADMAMwA6ADsANAA8AD0ANAA7ADwAPgA/AEAAPgBBAEIAPgBDAD8AQwBEAEUAQwBGAD8APwBHAEgAQABJAEoAQABIAEkASwBMAE0ASwBOAE8ASwBQAE4ATABRAE0ATABSAFMATQBUAFUATQBVAFYATQBRAFQAUQBMAFMAUQBXAFQAWABZAFoAWABbAFwAWQBYAF0AWQBeAF8AWQBdAGAAWgBhAGIAWgBjAFgAXQBkAGUAXQBcAGQAXQBYAFwAZgBnAGgAZgBoAGkAZgBqAGsAZwBsAGgAZwBtAG4AZwBvAHAAaABxAHIAaABsAHEAbABuAHMAdAB1AHYAdAB3AHgAdQB5AHYAdQB6AHkAdQB7AHoAdQB8AHsAKwB9ACcAfQAoACcAfQB+ACgAKgApAH8ABgAFAAkABwABAAUALAAoAH4AgAB7AIEAewCAAHoAewB8AIIAXwCDAFkAgwCEAFoAgwBaAFkAHQAZABwAHQAcACUATwCFAEsAhQBMAEsAhQCGAEwARgBDAEUARgBHAD8ASABAAD8AUgBMAIYAUwCHAFEAIgAbAIgANgA0AD0AawBvAGYAbwBnAGYAYQBaAIQAiQB8AIoAfAB1AHgAfACJAIIAggCBAHsAiwCMAHgAjACKAHwAjAB8AHgAeAB1AHQAeAB3AIsABAAIAAAACAAFAAAAAwACAI0AbQBnAHAAbgBsAGcAVwBRAIcAOQA6ADMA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KgAsACsAKgAtAC4AKwAsAC8ALAAwADEALAAuADIAMwA0ADUAMwA2ADcANgAzADgANgA4ADkANwA6ADMANwA7ADwANwA9AD4APQA/AEAAPQA3ADYAQQBCAEMAQQBEAEUAQQBGAEcAQQBHAEIARABBAEMARABDAEgARABIAEkARQBKAEEARQBLAEwAQwBNAE4ATwBQAFEATwBSAFMATwBUAFUAUABWAFEAUABPAFUAUABVAFcAUABXAFgAUQBZAE8AUQBaAFsAVQBUAFwAXQBeAF8AXQBgAGEAXQBhAGIAXQBfAGMAXwBkAGUAXwBlAGMAXwBmAGcAYwBoAGkAYwBlAGgAZQBqAGsAbABtAG4AbABvAHAAbwBsAG4AbwBuAHEAbwBxAHIAcABzAHQAcAB1AGwAcABvAHYAdwB4AHkAeQB6AHsAeQB4AHwALQAqACkAKQAlAH0ALgAsACoACAB+AAIAfgADAAIABwABAH8AKAB9ACUAgAB7AIEAewB6AIEAegB5AHwAZgBfAF4AXgBdAIIAZwBkAF8AGwAYAB8AWgBRAFYAVgBQAIMAWwBZAFEASwBEAEkASwBFAEQAWACDAFAAVwBVAIQAhQAaAB4AGQAYABwAOgA0ADMANQA4ADMAcwBwAHYAYgCCAF0AhgCHAIgAiAB7AIkAiACJAIYAiACKAHkAiAB5AHsAiACLAIoAiQB7AIAAjACKAIsAigB3AHkAigCMAI0AiwCIAIcAjQB3AIoABAAAAAMABQAGAAAAcgCOAG8AjgB2AG8AcQBuAI8AhABVAFwAVABPAFMAPwA2ADkAPwA9ADYADAALABEADQASAAsAFQAUAA4AFQAOABMAQgBNAEMATgBIAEMAWQBSAE8AjwBtAJAAbQCPAG4AbQBsAJEACgCSAAYAkgAKAJMARgBBAEoASgBFAJQAlQCWABQAlQAUABYAfwAJAJcACQAGAJIACQB/AAEAMgAwACwAMQAvACwAIwAdACIAmACUAEUAmABFAEwAmQCaAD0AmQA9AEAAmgA+AD0AYABdAGMAYABjAGkAdQBwAHQAdQCRAGwAkQB1AJsAFwAQAA8AFwAUAJYAEAALAA8AEAAXAJwAOwA3AD4APAA6ADcAnQAkAJ4AnQAiACEAJAAaAIUAJACdACEAJgAvAJ8AJgAlACsALwAmACsAZABqAGUAawBoAGUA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KOdbBUwOiwAx8S0Mp+ZbBRMNgwAZ8S0Mp+ZbBdEGgwDn8S0MNPBbBUwOMQB18S0MNPBbBUwOdQAx8S0MNPBbBUwOMQB18S0MNPChA0wOMQB18S0MKOdbBZkFzwCL8S0MYOhbBRgF5wCD8S0MKOdbBZkFiwDP8S0MAAABAAIAAAADAAQAAAAFAAMABQAAAAYAAwAHAAgAAwAFAAcABgAJAAoABgACAAsABgAMAAUADQAOAA8ADQAQABEADQASABMADgANABQADgAUABUADwAWABAAFwAYAA8AFwAPAA4AFwAZABoAGwAcAB0AGwAeAB8AGwAgACEAIAAbAB0AIAAdACIAIQAjACQAIQAkACUAIQAlABsAIQAmACcAHQAcACgAKQAqACsAKQAsAC0AKQAuAC8AKQAwACoALgAxADIALgApAC0ALwAzADQALwA1ADMALQA2ADEANwA4ADkANwA6ADsANwA8AD0APAA+AD8APAA3AD4APQBAADgAPQBBAEIAQQA9ADwAQQBDAEQARQBGAEcARQBIAEkARQBKAEsARQBHAEoASABMAE0ASABNAE4ASABFAEsASQBPAEUASwBQAEwAUQBSAFMAUQBUAFIAUQBVAFQAUQBWAFcAUQBTAFYAVABYAFkAUgBaAFMAUgBZAFsAUgBcAF0AUwBaAF4AXwBgAGEAXwBiAGAAXwBjAGQAYgBlAGYAYgBfAGcAYABoAGkAYABiAGgAZwBkAGoAZwBlAGIAawBsAG0AawBuAG8AawBwAHEAbABrAG8AbAByAHMAbAB0AG0AbAB1AHIAbQB2AHcAbQB4AGsAbwBuAHkAegB7AHwAegB8AH0AegB9AH4AewB/AHwAewCAAIEAewCCAH8AewCDAIQAfACFAIYAfACGAIcAfwCIAIUAWwBcAFIANgAtACwALAApAIkAMQAuAC0ACACKAAMAigAEAAMABwAFAIsAKwCJACkAjABTAF4AWgBSAF0AgAB7AIQAHgAbACUAdgBtAHQAdABsAI0AdwB4AG0AjgBIAE4AcwCNAGwAjwAdACgAHAAbAB8AOQA6ADcAOwA+ADcAYwBfAGEAZABnAF8AfgCDAHoAgwB7AHoAfQB8AJAAVwCRAFEAVgBTAIwAWABUAFUAVQBRAJEAWQBSAFQAAQAAAAQAAgAGAAAAaQCSAGAAkgBhAGAAaABiAJMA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kwCUAJUAkwCWAJcAkwCYAJkAlACTAJcAlACaAJsAlQCcAJMAlQCdAJ4AnwCgAKEAnwCiAKAAoACiAKMAoACkAKUAoQCmAJ8AoQCnAKgAoQClAKcAoQCgAKUAqQCqAKsAqgCsAK0AqwCqAK4AqwCvAKkArgCwAKsArgCxALIArgCyALMArgCqALEAtAC1ALYAtAC3ALUAtAC2ALgAtgC1ALkAtgC6ALsAuAC8ALQAuAC7AL0AuAC9AL4AuAC2ALsAvwDAAMEAvwDCAMMAvwDEAMUAwgC/AMUAwwDGAL8AwwDCAMcAxQDIAMIAyQDKAMsAyQDMAM0AyQDNAMoAzQDOAMoAywDPANAAywDKAM8AywDRAMkA0gDTANQA0gDUANUA1ADWANcA1QDUANcA1QDYANIA1wDZANUA1wDWANoA2wDcAN0A2wDeAN8A2wDgAOEA4ADbAN8A4ADiAOMA4ADfAOIA4QDkAOUA5gDnAOgA5gDpAOcA5gDoAOoA5gDrAOkA6QDsAOcA6QDtAO4A6ADnAO8A6ADvAPAA8QDyAPMA8QD0APUA8QDzAPQA8QD2APcA8wD4APQA8wD5APoA9QD7APwA/QD+AP8A/QAAAf4A/QABAQAB/gACAQMB/gAEAQUB/wADAQYB/wD+AAMB/wAHAf0A/wAGAQgBCQEKAQsBCgEMAQ0BCgEOAQ8BCwEKARABEAERAQsBEAEKAQ8BEAEPARIBEAESARMBFAEVARYBFAEWARcBFgEYARcBFwEZARoBFwEaARsBFwEcARQBFwEYARkBGAEWAR0BHgEfASABHgEgASEBHgEhASIBHgEjASQBIQElASYBIgEnASgBIgEhAScBKQEqASsBKQErASwBKQEtAS4BKgEvASsBKgEwATEBLAErATIBLAEyATMBLAEzATQBNQE2ATcBNQE3ATgBNQE4ATkBNQE5AToBNwE7ATwBOAE9AT4BOAE8AT8BOQE4AT4BOQFAAUEBOQE+AUABSgBNAEcAQgFDAUQBQgFFAUYBRQFHAUgBRQFCAUcBRwFJAUgBSgG4AL4ASwFIAUkBSAFMAUUBSQFNAUsBSQFOAU0BTwFQAVEBTwFRAVIBUQFTAVQBUQFUAVUBUQFWAVIBUQFVAVcBTAFIAVgBTAFZAVoBWwGGAH8AhgBcAYAAhgBbAV0BXQHPAF4BzwBdAVsBzwDOAF4BXgFfAWABXgFhAWIBzgA5AGEBzgDNAGMBzgDPAMoAYQFeAc4AZAE4AGUBOAA7AF8BOABkATcAZQE4AF8BXwFmAWABXwFeAWIBOwA2ADwAOwBFAF8BOwA6AD4ARQA7AD4ARQBCAGcBZgFoAWkBZgFfAUUAagFbAX8AagF/AIEAagGIAGsBagFsAdAAiABqAYEAiACFAG0BawFuAW8BbgFrAYgAbgFwAXEBbwFyAWsBcwGMAIkAcwF0AXUBjAB2AYoAjABzAXUBdAFzAXcBdAF4AXIBdwHTAHQBdwF5AdYA0wB3AdQA0wDSAHoB0wDRAHgBeAF0AdMAcgFvAXQBewHQAGwB0ADPAFsB0AB7AcsA0ABbAWoBbAFqAWsBfAGuALMAfQF+AX8BfgFOAYABfwGBAX0BfwGCAYEBgwF+AYABgwF/AX4BhAFUAVMBVAGEAYUBVAGGAVUBUwFRAVABTgF+AU0BhwG6ALYAiAGDAYkBiQGDAYABiQGKAYsBcQBsAGkAcQBrAIwBbABqAGkAbACdAG0AbABxAI0BjQGOAY8BjQGeAGwAjQGQAZ4AjgGNAXEAjgGRAZIBjwGTAY0BlAErAJUBKwAqAJYBKwCUAScAKwCWAZcBlQGXAZgBlwGiAJ8AlwGmAJgBlwGVASsAlwGWAaIAmAGZAZMBpgChAJoBpgCXAZ8AmQGYAaYAmQGbAZwBkwGPAZgBnQGeAJABngCdAZUAngGfAaABnwEHACEAnwGeAQIAoAGhAaIBoQEgAKIBoQGgAZ8BogGjAaQBIAChAR4AIAAdAKUBowGmAacBowGiASAApAGoAakBlgGjAKIAowCWAaoBowCrAaAAqgEqAKgBKgAjAKgBKgCqAZYBqAGsAakBIwAiACYAIwAqACQArAGoASMArAGtAa4BqQGiAaQBrwGwAfAArwG8ALABvACvAbQAvAC4AEoBsQFEAbIBRAFDAbIBsgEDAQIBQwFCAUYBUQBJAEYAUQBIALMBSQBRALIBSQBHAEYAAwGyAVEAAgGxAbIBAgG0AbEBBQECAf4ABQG1AQIBBQFjAGIAtQEFAWIAtQG2AbQBYgBmALUBYgBfAF4AZgBgAGUAZgBiAF4AtgG1AbcBtgG4AbkBtAECAbUB6gDwALoB6gC7AeYA8ADqAOgA8ADvALcA8AC3AK8BugHwALABvAGwAL0BsAC8AasAsACuAHwBvQGKAb4BigG9AYsBvgFBAb0BiwGIAYkBtwC0AK8BtwC5ALUAuQCHAbYAuQC3AL8BvwHvAMAB7wDsAMAB7wC/AbcA7ADpAO4A7ADvAOcAwQHCAcMBwQE6AUEBwgHBAcQBxAFBAb4BxQEdAcYBxQEZARgBGQHFAcEBOgHGATUBOgE5AUEBOgHBAcUBQQFAAb0BQQHEAcEBQAGvALwBQAG8Ab0BQAE+Aa8AMgAnATMAMgAtADEAMgA5AMcBOQDOAMgBOQAyADEAOQA3AGQBxwHIAckByAHHATkAzABjAc0AzADJAMoBYwHMAMsBywF9AMwBfQDLAcwAfQB8AMwBfQB4AHcAzAHHAckBzAHNAc4BfAB9AHcAfAB5AHsAzQHMAXwAzQHPAdABzgHHAcwBIwEoAdEBIwEeASIBKAEyAMcBKAEjASIB0QEoAccBygHRANIBygHTAX4A0QDTANQB0QDKAckA0QDLAHsB0gHUAdUB1AHSAdEA2ADVANYB2AB6AdIA2ADXAdgBegHYANgB1wHSAdUB1wHZAdoB1wHYADIBMgHWATMBMgEvAdcBLwEyASsBLwEqATEB2QHXAS8B2QHbAdwB2gHSAdcBdQB0AHgAdQB+ANMBfgDMAMoBfgB1AHgAfgB9AMwA0wHKAdIBmgGhAKgA3QHeAd8B3QGcAZsB3QHfAeAB3gHdAeEB3wHiAeAB4QHjAd4B4QHkAeMB5QHxAPcA5QHmAfEA4gHnAeAB5wHoAZYAmACTAJwAnACVAJ0BnAHdAeABmwGZAaYA+QDzAPIA8gDxAOYB6QHjAeQB6QGmAeoB4wHpAesB6wHpAeoBqwGkAKAApgGjASAApgHpAacB6gHsAesB7QGlAR0A7QEdAO4B7AHvAfgA7AHqAfAB8QFWAFsA8gHzAfQB8wG4AfUB9AH2AfcB9AH3AfIB+AHzAfUB+AH0AfMB+QH6AeYA+QHmALsBuAHzAbkBuAG2AbcB9QH7AfgBaABkAGAA+wH8AVwA+wH1Af0B/gEXARsB/wEAAgECAAL2AQICAQLCAf8BAQLDAcIBAwIBAgACAwIAAgIC7QDpAOsA6wDmAPoB9gEAAvcBVwBYAFUAVwBUAAQCBQIGAhwBBQIDAgcCBwIDAgICVgFRAVcBVgEIAgkCCAIKAgsCCAIMAgoCCAJWAVcBCQIIAg0CVwEMAggCCwIJAQsBCwINAggCCwIRAQ0CCwIKAgkBEQEQAQ4CEQELAgsBDwIQAhECDwI1ABICEAITAhECEAIUAhUCEQI2ADUAPAA/ADoAPwA8ABECPwAWAj0ANgARAjwANgA7ADgANQAXAhICNQAPAhECNAAXAjUANAA1ADAANABQAE8AFwJZARICFwI0AE8ATwBLABcCTwBIAEwASwBPAEwASwBHAE4AWQEXAloBWQFMAVgBhgFUAYUBhgEMAlUBDAKGARgCDAJXAVUBGAIKAgwCGQKBAYIBGQIaAtoAgQEZAhsCrQDZABoCrQCxAKoAsQCtABkCGgIZAq0AGgLXANoA2gAcAhsC2gDWAB0C2gAbAhkC1gB5AR0C1gDUAHcBHQIeAhwCeQGSAB0CeQFzAYkAeQGJAIsAeQF3AXMBkgCPAB8CkgB5AYsAHgIdAiACHALaAB0CIAIhAh4CCgIMAQkBCgIYAiICDAEKAQkBDAEKAiICIwIoACkAIwIkAigAKQAnAJQBJQImAicCJQKRASYCkQGOAXEAkQElApIBJgIoAicCKQJrAG8AKQKMAWsAKAIqAicCKAIrAioCJwIsAiUC3ADbAC0CLAInAi4CJQAiACwALAAoACQCLwIwAjECLwKuAa0BLwIyAjACMgIvAjMCMAI0AjECMwIuAjICMwIsAi4CNQI2AuEANQLhAOUANgItAtsANgLbAOEANAI3AjgCNAIwAjkCBAAAAAgACAACAJ4BrgEvAjECrQGsASMALQEpASwBLQEsATQBLQE9AT8BNAHWAToCNAE6AjsC1gEyAdgA1gE0ATMBOgLWAdUAOgLVANkAOgKsADsC2QDXABoC2QCtAKwArACqAKkArACvADsCrAA6AtkArwCrALwBrwA9ATsCrwCsAKkAPQGvAD4BPQE4AT8BPQEtATQBPQE0ATsCPwEuAS0BPAIIASYBPAL/AAgBCAEGAT0CBgFRALMBBgEDAVEABgGzAT0CPQKzAUgAPQJIAFAAPQI+AggBUAA0AC8ALgA9AlAALgBQAC8ALgAtADMALwAwAC0AMwA+Ai4APgIzACcBPgI9Ai4AJwEyACgBJwEmAT4CJgEHATwCJgEIAT4CJgEnASEBXAGCAIAAaAFmAUUAaAE/AmkBPwJAAkECPwJoAUACQAJCAkECZwFCAEQAQgJAAkMCQwJEAkICQQJFAj8CDwANABgADwALAA0ARgI/AkUCbQGFAIcAhACAAIMARwJIAkkCSAJHAkoCSAJKAksCSQJGAkUCSQJFAkcCFgAUAAwATAJLAk0CTQJOAkwCTQJLAkoCdgGNAIoAcAFuAYgAcAFIAnEBcQFIAksCFgJAAD0AFAJPAhUCTwJQAlECFQITAhACFQJPAlICUgJPAlECDgIQARMBUAJPAlMCUQJEAlICUwJUAlUCUwJVAlACVgJXAgsAVgILABAARAJDAlgCRAJYAlICHwKPAJEAWQJaAlsCWQJbAlwCWgJZAk4CTgJNAloCEgAOABEAEQALAFcCEwAMAA4AXAJdAlkCXAJVAlQCVQJcAlsCDQEOAQoBXQJcAiECIQIgAl0CnQBeAm0AnQBsAJ4AnQCVAJQAnQCbAF8CmwCdAJQAmwBhAGACmwCaAGEAmwBgAmECXwKbAGECYQJeAl8CYAJjAGECYwBgAl8AYwAFAQQBYgJhAmMAYgJjAAQBBAH+AAABBAEBAWICAQFeAmICAQEEAQABAQH9AGMCXgKdAF8CXgJhAmICXgIBAXIAcgBtAF4CbQByAGoAZAJlAh4BZAIeASQBZgJnAmgCZgLQAWcC0AHPAWcCZwJpAmgCzwHNAXwAegB5AGoCaQJnAmsCaAJsAmYCbQLDAG4CbQJvAsMAbAJwAnECbAJoAnICcwJ0AnQAcwJ0AHYAdAJ5AHQAdAJqAnkAdQJ2AncCdQLbAXYC2wF1AtwB2wHZAS8BMAEqAXgCdwJ5AnoCdwJ7AnUCeQJ3AnYCwAC/AMYAxgDDAG8CewJ3AnwCfAJpAmsCfAJrAnsCfQLGAX4CxgF9AjUBxgE6AcUBfwIbAIACfwLGAR0BfwJ+AsYBHQHFARgBHQEVAX8CFQEdARYBFQEUAYECGwAhAIACGwCBAhwAGwB/AhUBgAJ+An8CgAKCAn4CgAIHAIICIQAeAKEBIQChAZ8BIQAbABoABwCfAQIABwAKAIICBwCAAiEAggIKAH4CCgAJADYBCgB9An4CCgAHAAYACgA2AX0ClgCaAJcAlgCTAJkAmgCDAmEAmgCUAJcAmgCWAIQChALoAYUC6AHnAeIB6AGEApYAhQKGAoQC9gDxAPUA9gD8AIcC/AD2APUA/ACIAokC/ABTAIgC/AD7AFMAhwL8AIkCiQL8AYYCiAJcAIkCXACIAlIAXABWAPEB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aABeAGAAawBsAG0AawBuAG8AawBwAHEAbAByAHMAbABrAHQAbAB1AG0AdAB2AHcAdAByAGwAdABrAG8AeAB5AHoAeAB7AHwAeAB8AHkAfAB9AH4AeQB/AIAAeQB8AH4AegCBAIIAegB5AIAAegCAAIEAegCDAHgAhACFAIYAhQCEAIcAhwCIAIUAiQCKAIsAiQCMAI0AiQCOAIoAjgCJAI8AigCQAIsAjwCRAJIAjwCSAI4AkwCUADoAkwA6AJUAkACKAJYAlgCXAJgABgABAAMAAwAAAJkABwCaAAUAjACJAIsAmwCcAJ0AmwCdAJ4AnACGAIUAnACFAJ0AnQCIAJ8AngCfAKAAoQCiAKMAoQCkAKIAoQCSAJEApAChAKUAogCmAKMApQCnAKQAqAAzAKkAqACqADMAqgAvADMAqgCrAC8ApgCsAKMApgCtAK4AQAA8ADsAOwA6AJQAQQCvAD8AkgChAKMAGgAZACMAGgCwABgAIgAbACEAsQCyALMAsgC0ALUAsgCxALQAswC2ALEAtACtALUAQgA/AK8ArQC0AK4ArgCsAKYAtQC3ALIANwAyADYANwCpADMANQA0ADkAuACyALcAtwC5ALoAtwC6ALgAHQAcAB8AHQAgABsAuwC8AL0AvAC+AL8AvAC7AL4AmgALAAUAlwC/AJgAvwC2ALwAmACQAJYAmAC/AL4APgA9AEUAPgCVADoAwAC8ALYAtgCzAMAAoACfAMEAnwDCAMEAnwCeAJ0AwgCIAMMAxADFAMYAxACnAMcAxADGAMgAxQDEAMkAxgDKAMgAyQDLAMUAyQDMAMsAzQDOACYAzQAmAM8AzgAkACYAzgDQACQAygDGANEA0QDSANMAMAAvAKsAMQDUADQApwClAMcApwDEAMgA1QCIANYAiADVAMMAiACdAIUAiADCAJ8AiACHANYA1wDYANkA1wDLAMwA1wDaANgA2gDXANsA2ADcANkA2wCNAIwA2wCMANoA3QCZAAAA3QAAAN4A3ADfANkA3ADgAOEAJwAkANAAKADiACsAywDXANkAHgAcAOMA5ADlAOYA5QDnAOgA5QDkAOcA5wDgAOgA4gAtACsA4ADnAOEA4QDfANwA6ADpAOUABADeAAAABAACAAoA6gDlAOkA6QC9AOoA6QC7AL0A6wAYALAA6wDsABgA7AAcABgA7ADjABwAuQDtALoA7QC5AO4A7QDuAO8A1AA4ADQA0gDvANMA7wDwAO0A0wDKANEA0wDvAO4ALADPACYALAAlACoAKQArAC4A8QDtAPAA8ADmAPEA8ADkAOYAEAAPAPIAEQANAA8A8wD0APUA8wD2APcA8wD4APYA+ADzAPkA9gD6APcA+QD7APwA+QD8APgA/QD+AHgA/QB4AIMAgwB6AP8A+gD2AAABAAEBAQIBSgBHAEkASQBGAAMBSwAEAUwA9ADzAPcA9AAFAfUABgEHAQwABgEMABYABwEPAAwABwHyAA8AFgAOAAgBCQH8APsACQEKAQsBCQEMAQoBDAEJAQ0BCgEOAQsBDQEPAQwBEAFtAHUAEAFwAG0AcABrAG0AdQBsABEBDgESARMBDgEUAQsBfQB8AHsAewB4AP4AfgAVAXkA/AAJAQsBVgBUAF0AVgAWAVIAXABTAFsAFwEYARkBGAEXARoBGAEaARsBGgESARsBFQF/AHkAEgEaARMBEwEUAQ4BGwEcARgBEQFsAHMAcgB0AHcAHQEYARwBHAEeAR8BHAEfAR0BWQBaAFMAWQBVAFgAIAEhASIBIQEjASQBIQEgASMBBAFRAEwAAQEkAQIBJAElASEBAgH6AAABAgEkASMB/wB6AIIAJgEhASUBJQEXARkBJQEZASYBCAEOABcAEwANABUAJwEoASkBJwEPASoBJwErASgBKwEnASwBKAEtASkBLAEuASsBLAEvAS4BMAFkAGUAMAFhAGQAYQBeAGQAZQBjADEBLQEoATIBMgEzATQBbgBrAHEAbwA1AXQADwENASoBDwEnASkBFAANABIANgE3ATgBNgE4ATkBNgEuAS8BNwE2AQUBOAE6ATkBBQH0ADcBOwEDAUYAOwFGAFAAUABIADwBOgE9AT4BOgE/ATkBXwBeAGIAYABAAWgALgE2ATkBVwBVAEEBQgFDAUQBQwFCAUUBQwFFAUYBRQE9AUYBQAFpAGgAPQFFAT4BPgE/AToBRgFHAUMBPAFIAE4ASAFDAUcBRwEgASIBRwEiAUgBSQFKAVIASQFSABYBSgFVAFIASgFBAVUAHgFLAR8BSwEeAUwBSwFMAU0BNQF2AHQAMwFNATQBTQFOAUsBNAEtATIBNAFNAUwBMQFjAGcAZgBoAGoATwFLAU4BTgFCAUQBTgFEAU8BUAFRAVIBUAFTAVQBUAFVAVEBUAFWAVcBUQFYAVkBUgFRAVoBWgFRAVsBWgFcAVIBWgFbAV0BXgFfAWABXgFhAWIBXgFjAWQBYwFiAWUBYwFlAWYBZAFnAV8BZAFoAWkBaAFkAWMBaAFjAWoBawFsAW0BawFuAW8BawFwAXEBbgFyAXMBbgF0AXIBbgFrAW0BbwF1AWsBbwF2AXcBbQF4AXQBeQF6AXsBeQF8AX0BeQF9AXoBfAF+AX0BfAF/AYABfAF5AYEBfQGCAYMBegGDAYQBegGEAYUBhgGHAYgBhgGJAYcBhgGKAYkBigGLAYkBigGGAYwBigGNAY4BiQGPAZABhwGRAZIBhwGQAZEBkwGUAZUBkwGWAZcBkwGYAZkBkwGaAZsBmAGVAZwBmAGTAZUBmAGcAZ0BmQGYAZ4BlQGfAaABoQGiAaMBoQGkAaUBoQGmAacBogGhAagBogGoAakBowGqAasBowGsAaQBqAGtAa4BqAGhAa0BrwGwAbEBrwGyAbMBrwG0AbUBtAG2AbcBtAGvAbMBtAG3AbgBtQG5Aa8BtQG6AbsBswG8AbYBvQG+Ab8BvQG/AcABvQHAAcEBvgG9AcIBvgHDAcQBvwHEAcUBvwHGAccBwAHIAckBwAHHAcgBygHLAcwBygHNAc4BygHOAcsBzQHPAdABzQHKAdEBzgHSAdMBzgHQAdQBywHVAdYBywHTAdUB1wHYAdkB1wHaAdsB1wHcAd0B3AHeAd8B3AHgAd4B3AHXAeAB3QHcAeEB4AHiAeMB4AHZAeQB5QHmAecB5QHoAeYB6AHpAeYB5gHqAesB5gHrAecB5wHrAewB7QHuAe8B7QHwAe4B7QHxAfIB7QHvAfMB8QHtAfMB8gH0AfUB8wH2AfcBmgGTAZcB9gHzAe8B9gH4AfcB9wH4AfkB+gFSAVwB+gFTAVIBUwFQAVIBXAFaAfsB8AH8Ae4B/QHqAekB6gH9Af4B6gHmAekB/gH/AeoBAAIBAgICAAL0AQECAAL1AfQBAAIDAgQCAwIAAgICAwIFAgQCjQGKAYwBAQIGAgICBgIHAggCBgIBAgkCCgKWAZkBCgKZAZ4BlgGTAZkBngGYAQsC9AHyAfEBeAFtAWwBdAFuAW0BDAINAg4CDAIPAhACDwIMAg4CDwIRAhACEAIIAgcCCwKYAZ0BCAIQAhECBwIGAgkCiwGKAY4BiwGPAYkBkAGHAYkBEgITAhQCEgIPAhUCEgIRAg8CdgFvAW4BdgFuAXMBFgIXAhgCFgIZAhoCGQIWAhgCGQIbAhoC+wFaAV0BGwL5AfgB+AEaAhsClAGTAZsBlAGfAZUBoAGcAZUBDQIZAhwCDQIbAhkCHAIOAg0CHQL/AR4C/wEdAh8C/wHrAeoB/wH+AR4CHwLrAf8BIAIhAiICIAIjAgUCIAIFAiQCIAIkAiUCIQImAiICIQIgAiUCJQInAigCfwF8AYEBJwIlAiQCJwIpAigCKAIpAioCKwKGAYgBKwIsAoYBLAKMAYYBiAGHAS0CIwIEAgUC7AHrAS4C6wEvAi4C6wEfAi8CMAIxAjICMAIzAiYCMAImAjECMAI0AvwBNALuAfwBNAIwAjICVgFQAVQBVwFVAVABMQI1AjICNQIxAjYCNQI3AjgCOQI6AnkBOQJ5AXsBOgKBAXkBewF6ATsCMwIiAiYCPAJvAXcBPAI9Am8BPgI/AkACPwJBAkACPwI+AkICQAI4AjcCQgJDAkQCOwJ6AYUBOAJAAkECNwI1AjYCVQFYAVEBWQFbAVEBFwJBAj8CFwI/AkUCRQIYAhcCcAFrAXUBdQFvAT0CcQFsAWsBFAJGAkcCRgIUAhMCRgJIAkcCEwISAhUCLQKHAZIBSAIqAikCKQJHAkgCggF9AX4BfgF8AYABgwF6AX0BQwJIAkYCQwJCAj4CQwJGAkQCSQJKAmgBSQJoAWoBSgJpAWgBagFjAUsCTAJNAk4CTAJPAlACTAJQAk0CTAJRAlICUQJMAk4CUgJTAlQCTgJVAlYC2AHXAdsB2QHgAdcBVQJOAk0CVQJXAlYCVgJXAlgCWQKiAakBWQKqAaIBqgGjAaIBqQGoAVoCTwJbAlACZwFkAWkBXwFeAWQBXAJTAl0CXAJdAl4CXAJfAmACXAJUAlMCXwJhAmACXwJcAl4CzwHNAdEB0AHOAc0BXQJiAl4CYgJjAmQCYgJdAmUCZQJjAmICZgLdAeEBZgLaAd0B2gHXAd0B4QHcAWcCUwJSAlECsgG8AbMBtgG0AbMBaAJpAmoCaAJrAmwCaQJoAmwCaQJtAmoCagJkAmMCZwLcAd8BZAJqAm0C1AHSAc4B0wHLAc4BbgJvAnACbgJtAmkCbgJpAnECugG0AbgBugG1AbQBcgJzAnQCcgJ1AnYCdQJyAnQCdQJ3AnYCWgKoAa4BdwJYAlcCVwJ2AncC5AHiAeAB4wHeAeABawJ1AngCawJ3AnUCeAJsAmsCYQFeAWABYgFjAV4BeQJ6AnsCeQJ8AmECeQJhAn0CeQJ9An4CegJ/AnsCegJ5An4CfgKAAoECwwG+AcIBxAG/Ab4BgAKCAoECgAJ+An0CgQKCAoMChALKAcwBhAKFAsoBhQLRAcoBzAHLAYYCfAJgAmECSwJjAWYBhwKIAlsChwKJAn8ChwJ/AooChwKKAosCiAJQAlsCiAKHAosCrAGjAasBpAGhAaMBigKMAosCjAKKAo0CjAKOAo8CjQKOAowCkAKRAr0BkAK9AcEBkQLCAb0BwQHAAZICiQJ7An8CkwKUArUBkwK1AbsBlQKWApcClgKVApgClgKZApcClwKPAo4CmAKaApsCkgLAAckBjwKXApkCpQGmAaEBpwGtAaEBcwKZApYCcwKWApwCnAJ0AnMCsAGvAbkBuQG1AZQCsQGyAa8BcAKdAp4CnQKfAp4CnQJwAm8CbwJuAnEChgLLAdYBnwKDAoICggKeAp8CxQHGAb8BxwHAAb8BmgKdApsCmgKYApUCmgKfAp0CoAKhAqICoAKjAqQCoAKlAqECoAKmAqcCoAKnAqMCoQKlAqgCogKmAqACogKpAqoCogKrAqwCpgKtAqcCpgKiAqwCrgKvArACrgKxArICrgKzAq8CrgKwArQCrwK1ArYCsAKvArYCsAK3ArgCtAKxAq4CtAKwArgCtAK4ArkCtAK5AroCuwK8Ar0CuwK+Ar8CvgLAAsECvgLBAsICvgLDAr8CvgLCAsQCvgK7AsACvwLDAsUCwALGAsECwAK7Ar0CxwLIAskCxwLKAssCygLHAswCygLNAs4CygLPAssCygLMAtACygLQAs0CywLPAtECzALSAtACzALHAskC0wLUAtUC0wLWAtcC0wLVAtgC1ALZAtoC1QLUAtoC1QLbAtwC2ALWAtMC2ALcAt0C2ALVAtwC2ALdAt4C3wLgAuEC4ALfAuIC4ALjAuQC1wLlAtMC5QLmAtQC5QLUAtMC1gLYAucCqwKiAqoCrALoAqYC6QLqAusC6gLhAuAC6gLgAusC6wLgAuQC6wLsAu0C6wLuAukC6wLkAuwC0QLvAssC7wLwAscC7wLHAssCzwLKAvEC2QLUAuYC2gLyAtUC8wK0AroC2wLVAvIC8QLKAs4CtwKwAvQCrQKmAugC5wLYAt4C7QLsAvUC7QLuAusC7AL2AvUC9gLkAvcCxQL4Ar8C+AK7Ar8C+AL5ArsCwwK+AvoCyALHAvACyQL7AswC/ALkAuMC5AL8AvcC5AL2AuwC4wLgAuICqAKpAqECqQKiAqECpQKgAv0CvAK7AvkCvQL+AsACtQKvArMCswKuAv8CtgL0ArACxgLAAv4C/QKgAqQCsgL/Aq4CsQK0AvMC0gLMAvsC+gK+AsQCAAMBAwIDAAMDAwQDAAMCAwMDAwMCAwUDAwMGAwcDBAMIAwkDBAMKAwADBAMHAwgDBAMDAwcDCwMMAw0DCwMOAw8DDAMLAxADDAMRAxIDDAMQAxEDDAMSAxMDDQMMAxQDEAMLAw8DEAMVAxEDFgMXAxgDFwMWAxkDFwMZAxoDGAMbAxYDGAMcAx0DHgMfAyADHgMYAxcDIQMiAyMDIQMkAyUDIgMmAycDIgMnAygDIgMhAykDIwMiAyoDKQMrAyYDKQMhAyUDLAMtAy4DLAMvAzADLAMxAzIDMQMsAzADMQMzAzQDMQMwAzMDMQM1AzYDNgMyAzEDNwM4AzkDNwM6AzsDNwM8Az0DOAM3AzsDOQM4Az4DOwM/AzgDQANBA0IDQANDA0QDQwNFA0YDQwNGA0cDQwNIA0UDQwNAA0gDRANJA0oDSANLA0UDSANCA0wDTQNOA08DTQNQA1EDTQNPA1IDTgNRA1MDTgNTA1QDTgNVA1YDVgNPA04DVwNYA1kDVwNaA1gDWgNbA1gDWANcA10DWQNdA14DWQNfA1cDWQNeA2ADWQNYA10DYQNiA2MDYQNkA2IDYQNjA2UDZANmA2cDYgNoA2kDYgNnA2oDYwNpA2sDYwNrA2wDYwNiA2kDbQNuA28DbQNwA24DbQNxA3IDcANyA3MDcANzA3QDbgN1A3YDbgN3A28DeANuA3ADeANwA3kDegN7A3wDegN9A34DegN/A30DfwOAA4EDfQN/A4EDfQOCA4MDfgODA4QDfgN9A4MDfgOEA4UDhgOHA4gDhgOJA4oDhwOLA4wDhwOGA4sDhwONA44DhwOMA40DiAOHA48DiwOQA4wDiwOGA4oDkQOSA5MDkgOUA5UDkgORA5QDkwOWA5cDkwOYA5EDlAORA5kDlAOZA5oDmwOcA50DmwOeA58DngObA6ADngOhA6IDngOiA6MDngOgA6EDnwOeA6QDoAOlA6EDoAObA50DKgMiAygDKgOmAyMDpwOoA6kDpwOpA6oDpwOrA6wDqAOnA60DqQOuA6oDrQOvA7ADrQOwA6gDsQOyAzkDsQM5A7MDsgO0AzcDsgM3AzkDrgO1A7YDrgOpA7cDuAO5A7oDuQO2A7sDuQO4A7wDqwO9A6wDqwOnA6oDvgO/A8ADvgPAA8EDvwO6A7kDvwO5A8ADwAO5A8IDwQPCA8MDxAPFA8YDxAPGA8cDxQPEA8gDxQPJAxsDHAMYA8oDxwPLA8wDxwPNA8QDywPHA8YDzgPPAyMDzgMjA6YDzwPQAyEDzwMhAyMDzQPHA70DvQOrA80D0QNOA1QD0gPTA9QD0gPVA9YD1QPSA9cD1QPXA9gD1wPZA9gDSQNDA0cDSQNEA0MD2gPYA9kD2APbA9UD2QPcA9oD2QPdA9wDLwMsAy4D2wPYA94D2wPfA1UD4ANQA00DUQNOA00D4QPiAwoD4QPjA+QD4wPlA+YD5APjA+cD5wPjA+YD6AMEAwkD5QPjA+kD5gPUA+cD6QPqA+UD6QPrA+oD7APtA0QD7ANEA0oD7QPuA0AD7QNAA0QD1APTA+cD0wPSA9YDlgOTA+8D8APxA/ID8APzA/QD8wPwA/UD9QPwA/IDJAMhA9ADJQP2AykD8QPwA/cD8gP4A/UD9wPMA8sD9wPLA/ED+QMeAyAD+QP6Ax4D+gPKAxgD+gMYAx4D+AP7A5gD+APyA/wD/QOSA/4D/QP/A5ID/wOTA5ID/wPvA5MDAAQBBAIEAAQDBAEEAwQEBAEEBAQFBDoDPAM3A7QDAgSwA68DAgQGBAAEsAMCBAEEKwMpA/YDJgMiAykDBgQCBAcEBwTzAwYEBwT0A/MDCAQxAzQD3QMJBNwDCQTdAwoECQQKBAsETANLA0gDDAQNBA4EDAQLBA8ECwQQBAkEDwQLBAoEWwNaAxEEWwNcA1gDEAQLBBIEEAQTBDUDFARZA2ADFQQWBBcEFQQNBBYEDQQMBA8EDQQVBA4EQQNAA+4DQgNIA0ADFwQYBBUEFwTqA+sD6gMXBBYEBgMDAxkEGAQXBBoEGAQbBF8DHAQdBDIDHAQyAzYDHAQ1Ax4EHAQZAx0ENQMxAwgENQMcBDYDHgQTBB8EEwQQBBIEEwQeBDUDHwQgBB4EIQQRBFoDEQQhBCIEIgSZAyMEmQMiBCEEmQOYAyMEIwT7AyAEmAOTA5cDmAOZA5ED+wP4A/wD+wMjBJgDIAQfBCMEHwMaAyQEHwMeAxcDGgMfAxcDGgMcBB4EJAQaAx4ElQP+A5IDlQOaAyUEmgMhBCYEmgMmBCcEmgOZAyEEmgOVA5QDJQSaAycEJwQbBCgEJwQpBCoEJgRfAycEJgQhBFoDJgRaA1cDXwMmBFcDXwNZAxQEGwQYBBoEGwQnBF8DAQMAAysEAQMFAwIDBQMBAywEBQMZBAMDLAQtBCkELQQsBAEDLQQ6AykEKQQnBCgEKQQFBCoEOgM3Az0DOgMtBDsDBQQEBAMEBQQpBDoDwwMuBC8ELgTDA8IDLgQwBDEELgQyBDMELgQzBDAELwQuBDEEwgO7AzIEwgPBA8ADwgMyBC4EMQTfAzQEMARPA1YDMAQzBE8DMARVAzEEVQNOA9EDVQMwBFYD3wMxBFUD3wPbA94DNAQ1BDYEHQQtAzIDLQMdBDcELQMsAzIDNwQZAzUEGQM3BB0EGQMbAzUEGQMcBBoDNQTJAzYEGwMZAxYDGwMYAx0DyQM1BBsDyQPFA8gDNgQxBDQEtgMyBLsDtgO5A7wDMgS2AzgEuwPCA7kDOAQzBDIEOAS1AzkEtQOuA7cDtQM4BLYDOQQ6BDgEPgM/AzsEPgOzAzkDPwM+AzgDPwM7Ay0EPwMrBDwEPwMBAysEPwMtBAEDOwQ/AzwEPATiAzoEKwQKAzwECgMrBAADCgMEA+gD4gM8BAoD4gPhA+QDOgQ5BDwEMwRSA08DMwQ4BD0EUgMzBD0EUgPgA00DewN6A34DewN+A4UDPgQ/BEAEPwRBBEIEQARDBEQEQAREBD4ERQRABD8ERQQ/BEIERgQVAxADQQQ/BEcERwRIBEkEQgRKBEUEpANLBJ8DpAOeA6MDSgRCBEwESgRNBE4ETwSCA30DUARRBFIEUARTBFQEUgRRBFUEVQRRBFYEVwRxA20DcgNwA20DWARWBFkEVgRDBFUEWQRWBFEEWQRaBFsEFANcBA0DFAMMAxMDQwRWBEQEagNoA2IDXQReBF8EXQRfBGAEXgRdBGEEXwRiBGAEYQRjBF4EYQRkBGMEZQR1A3gDZQR4A2YEdQNuA3gDYgRnBGgEYgRpBGAEYARqBF0EiQOGA2sEigNsBIsDagRgBG0EbQRuBGoEZQNjA2wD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JwAoACkAJwApACoAKAArACwAKQAtACoAKQAsAC4AKQAvADAAKgAxACcAKgAtADIAMwA0ADUAMwA2ADcAMwA4ADkANAAzADkANAA6ADsANAA8ADoANAA5ADwANQA9ADMANQA0AD4AOQA/ADwAQABBAEIAQABCAEMAQABEAEEAQABFAEYAQQBHAEgAQgBJAEoAQgBBAEgAQwBKAEsAQwBCAEoAQwBLAEwAFAAPABMATQBOAE8ATgBNAFAATgBQAFEATwBSAE0AUABTAFEARQBAAEMARQBDAEwAVABRAFMAUQBVAE4AUwBWAFQAVwAAAAwAVwBYAAAADAAEAFkAVQBRAFoAWwAQABcAXABdAF4AXQBfAGAAXgBVAFoAXgBaAFwAYQBdAGAAYQBeAF0AWQAEAAsAXwBdAGIAIgAbACUAYwBhAGQAZABlAGMAZABhAGAALwApAC4AZgBnAGgAZwBpAGoAaABnAGsAaABsAGYAawBnAGoAHAAZAB4AHAAeACYAJAAbACMAbQBqAGkAagBuAGsAaQBfAGIAaQBiAG0ACAACAAcAbgBqAG8AcAAqADIALQApADAAcQByAHMAcgB0AHUAcwBuAG8AcwBvAHEAdgByAHUAdgBzAHIABQABAAMAAwAAAFgABgACAAEAdAByAFYAVgBTAHQAdQB3AHYASQBCAHgAdwB1AHkAeQB6AHsAfAB9AA0AfAANABgAfQAOAA0AfQB+AA4AGAAQAFsAfwCAAIEAfwCCAIAAggB/AGUAZQBkAIIAIAAaAB8AHwAZAIMAIQAbABoAgQCEAIUAgQCGAH8AhACBAIAAhQCHAIgAiQCKADUAiQA1AIsAhgCBAIwAjACNAI4AjACOAIYAEQAOAH4AEgAPAA4AjwCQAJEAjwCOAI0AjgCPAJIAkgCPAJEAPgCLADUAPgA0ADsAkACPAJMAkACUAJUAkQBSAJIAlgCXAEAAlgBAAEYAUgBPAJgAUgCYAJIAKwAoAJkALAApACgAmgCHAJsAmgCcAJ0AnACaAJ4AngCaAJsANgAzAD0APQA1AIoAhwCFAIQAhwCaAIgAmwCfAJ4AoACDABkAoAAZAB0AnwCbAGwAbABoAJ8AoQCiACcAoQAnADEAogAoACcAogCZACgAMQAqAHAAowB7AKQAowCkAKUAewB3AHkAewB6AKQARwBBAEQARABAAJcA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JwArACwAKAAtAC4AKAAnAC0ALQAsAC8ALQAvADAALQAnACwAMQAyADMAMQA0ADUAMQAzADYAMgA3ADgAMwAyADgAMwA5ADoANgA6ADsANgA7ADwANgAzADoAPQA+AD8APQBAAEEAQABCAEMAQABEAEIAQAA9AEQAQABDAEUAQQBGAEcARABIAEIARAA/AEkASgAFAAkASgBLAAUASwBMAAYASwAGAAUATQBOAE8ATQBPAFAATgBNAFEAUQBSAE4AEwAOAFMAFAAPAA4AUABUAE0AUABVAFYAVQBQAE8AVwBYACgAVwAoAFkAWABaACYAWAAmACgAVABbAFwAVABQAF0ACgAGAEwAAQAAAAYAXgBcAFsAXgBfAGAAXABeAGEAWwBUAF0AYQBeAGAALgAtADAALgBZACgAXwBeAGIAYABjAGEAYgBkAF8AYgBlAGQAZgAxADUAZgBnADEAZwAyADEAZwBoADIAYwBgAGkAaQBqAGMAIwAcAGsAHwAaABwAbABtAG4AbABvAHAAbwBsAHEAcAByAHMAcQBsAG4AKQAmAFoAKgB0ACcAbQBsAHUAbgB2AHEAdQBWAFUAdQBVAG0AdwB4AA0AdwANABEAeABTAA4AeAAOAA0AdgBuAHkAeQB6AHYAewB8ABsAewAbAH0AfAAcABsAfABrABwAfgB/AIAAfgCAAIEAfwCCAIAAfwCDAIQANwAyAGgAOACFADMAgQByAH4AgQBkAGUAZACBAIAAKwAnAHQAcgCBAHMAcgBwAG8ACAAFAAcACAAHAAwAhgCHAIgAhgCJAIoAhwCLAIwAhwCGAIsAiwCNAIwARgBAAEUARgBBAEAAjQCLAI4AjgCPAI0AjgCQAI8AjACRAIcAFgAPABUAkQCMAFIAUgBRAJEAAgADAAAAkgCTAGoAkwCUAJUAagCTAJYAagBpAJIAlgCTAJUANAAxADYANAA2ADwAlACTAJcAlQCJAJYAlwCYAJkAlwCZAJQAmgCbAEEAmgBBAEcAmwCcAD0AmwA9AEEAiQCGAIgAiQCVAIoAIAAdABoAnQCeAHoAngCdAJ8AngCfAKAAegB5AJ0AnwCPAKAAEAANABIAEAASABkAkACgAI8AoAChAJ4ASQBIAEQAoQCiAKMAoQCgAKQAIgB9ABsAIgAhACUApQCiAKYApQCmAKcAogClAKMAogChAKQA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SOgiCXUSQG4A//DEgeEiCU4MwG4A//DEgeEAAE4MwZIA//DESOgiCU4MQG4A//DEq+uRBE4MfwAA//DEgeEAAHUSwZIA//DESOgAAHUSQJIA//DESOgAAE4MQJIA//DEq+uRBHUSfwAA//DE8OGRBHUSAAB/ICE7auOTAnUSAAB/ICE7auOPBnUSAAB/ICE7XuaTAnUSAAB/ICE7XuaPBnUSAAB/ICE72OeRBHUSAAB/ICE7AAABAAIAAwACAAEABAADAAEABQADAAQABgAHAAgACQAIAAcACQAKAAgACwAJAAcADAALAAcADAANAA4ADQAIAAoADwALAAwAEAANAAoADgANABAADgAPAAwAEQANAAwAEgATABQAEwAVABYAFAAXABIAFgAUABMAGAAWABUAGAAVABkAGgASABcAGgAXABsAHAAbABcAGwAcAB0AHQAZABUAGQAdABwAHgAfACAAIQAgAB8AIgAgACEAIwAiACEAHd6RBLLzAAB///DEgeEAALLzAAB///DEgeEiCbLzAAB///DESOgAALLzAAB///DESOgiCbLzAAB///DEq+uRBLLzAAB///DEgeEiCYvtwW4A//DEgeEiCbLzwW4A//DESOgiCYvtQG4A//DEHd6RBIvtgQAA//DESOgiCbLzQG4A//DEq+uRBIvtfwAA//DEHd6RBIvtAACB//DEgeEiCYvtAACB//DEgeEAAIvtAACB//DE8OGRBIvtAACB//DEauOTAovtAACB//DEauOPBovtAACB//DESOgiCYvtAACB//DESOgAAIvtAACB//DE2OeRBIvtAACB//DEXuaPBovtAACB//DEXuaTAovtAACB//DEq+uRBIvtAACB//DEgeEAALLzwZIA//DEHd6RBLLzgQAA//DEgeEAAIvtwZIA//DESOgAALLzQJIA//DESOgAAIvtQJIA//DEq+uRBLLzfwAA//DE8OGRBIvtAACBICE7auOPBovtAACBICE7auOTAovtAACBICE7XuaPBovtAACBICE7XuaTAovtAACBICE72OeRBIvtAACBICE7AAABAAIAAwACAAEABAACAAMABQAEAAMABgAHAAgABgAJAAcACAAKAAsACgAIAAcADAANAA4ADwAOAA0ADwAQAA4AEQAPAA0AEgATABQAEgARAA0AEwAOABAAFQARABIAFgATABAAFAAVABIAFAATABYAFwATABIAGAAZABoAGAAaABsAGQAHAAkACQAaABkAGwAcAB0AHAAbABoAHQALAAoACwAdABwAHgAfACAAIQAgAB8AIgAgACEAIwAiACEAVRSRBHUSgQAA//DEuBciCXUSwG4A//DEVRSRBE4MgQAA//DEfx4iCXUSP24A//DEuBciCU4MwG4A//DEuBcAAE4MwJIA//DEVRSRBE4MAACB//DEuBciCU4MAACB//DEuBcAAE4MAACB//DEfx4iCU4MAACB//DEfx4AAE4MAACB//DE4yGRBE4MAACB//DEfx4AAHUSP5IA//DEfx4AAE4MP5IA//DE4yGRBHUSfwAA//DE4yGRBE4MfwAA//DEuBcAAHUSwZIA//DEfx4iCU4MQG4A//DEVRSRBHUSAAB///DEuBcAAHUSAAB///DEuBciCXUSAAB///DEKBiRBHUSAAB///DEohmPBnUSAAB///DEohmTAnUSAAB///DEfx4AAHUSAAB///DEfx4iCXUSAAB///DEEB6RBHUSAAB///DElhyTAnUSAAB///DElhyPBnUSAAB///DE4yGRBHUSAAB///DEKBiRBHUSAAB/ICE7ohmTAnUSAAB/ICE7ohmPBnUSAAB/ICE7lhyTAnUSAAB/ICE7lhyPBnUSAAB/ICE7EB6RBHUSAAB/ICE7AAABAAIAAQADAAQAAgAFAAAABAACAAEABgAHAAgACQAIAAcACgAIAAkACwAKAAkADAANAA4ADQAMAAUADgAPAAMADwAOAA0AEAAAAAUAEAAFAAwAEQADAA8AEQAEAAMAEgATABQAFQAUABMAFQAWABQAFwAVABMAGAAZABoAGAAXABMAGQAUABYAGwAXABgAHAAZABYAGgAbABgAGgAZABwAHQAZABgAHgAfACAAIQAgAB8AIgAgACEAIwAiACEAVRSRBLLzAAB///DEuBcAALLzAAB///DEuBciCbLzAAB///DEfx4AALLzAAB///DEfx4iCbLzAAB///DE4yGRBLLzAAB///DEuBcAALLzwJIA//DEVRSRBLLzgQAA//DEuBcAAIvtwJIA//DEfx4AALLzQJIA//DEuBciCbLzwG4A//DEVRSRBIvtgQAA//DEfx4AAIvtP5IA//DE4yGRBLLzfwAA//DE4yGRBIvtfwAA//DEfx4iCbLzP24A//DEfx4iCYvtP24A//DEVRSRBIvtAACB//DEuBciCYvtAACB//DEuBcAAIvtAACB//DEKBiRBIvtAACB//DEohmTAovtAACB//DEohmPBovtAACB//DEfx4iCYvtAACB//DEfx4AAIvtAACB//DEEB6RBIvtAACB//DElhyPBovtAACB//DElhyTAovtAACB//DE4yGRBIvtAACB//DEuBciCYvtwG4A//DEKBiRBIvtAACBICE7ohmPBovtAACBICE7ohmTAovtAACBICE7lhyPBovtAACBICE7lhyTAovtAACBICE7EB6RBIvtAACBICE7AAABAAIAAwACAAEABAACAAMABQAEAAMABgAHAAgABgAIAAkABwAKAAsACwAIAAcACQAMAA0ADAAJAAgADQAOAA8ADgANAAwADwAQAAoAEAAPAA4AEQASABMAFAATABIAFAAVABMAFgAUABIAFwAWABIAFwAYABkAGAATABUAGgAWABcAGwAYABUAGQAaABcAGQAYABsAHAAYABcAHQALAAoAHQAKABAAHgAfACAAIQAgAB8AIgAgACEAIwAiACEA"}
 const buf=new DataView(Uint8Array.from(atob(bytes),c=>c.charCodeAt(0)).buffer)
 const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.8})
 let offset=0
 const pieces={}
 for(const [name,[nv,ni]] of Object.entries(parts)){
   const g=new T.BufferGeometry(),pos=new Float32Array(3*nv),norm=new Float32Array(3*nv),rgb=new Float32Array(3*nv)
   for(let i=0;i<nv;i++,offset+=12){
     new T.Color(buf.getUint8(offset+9)/255,buf.getUint8(offset+10)/255,buf.getUint8(offset+11)/255).convertSRGBToLinear().toArray(rgb,3*i)
     for(let k=0;k<3;k++){
       pos[3*i+k]=buf.getInt16(offset+2*k,true)/10000
       norm[3*i+k]=buf.getInt8(offset+6+k)/127
     }
   }
   for(let [key,data] of [['position',pos],['normal',norm],['color',rgb]])g.setAttribute(key,new T.BufferAttribute(data,3))
   g.setIndex(new T.BufferAttribute(new Uint16Array(buf.buffer,offset,ni),1))
   offset+=2*ni
   pieces[name]=new T.Mesh(g,paint)
 }
 const key=new T.DirectionalLight(0xfff1de,2.1)
 key.position.set(-4,7,5)
 world.add(key,new T.HemisphereLight(0xfff8ff,0xffe6dc,1.93))
 function rig(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
 function pivot(name,parent,x=0,y=0,z=0){
  const m=pieces[name]
  m.geometry.translate(-x,-y,-z);m.position.set(x,y,z);parent.add(m);return m
 }
 const ground=rig(world),slope=rig(ground),turn=rig(slope),air=rig(turn),deck=rig(air,0,.286),dog=rig(air,0,.302)
 const torso=rig(dog),body=pivot('body',torso),tail=pivot('tail',torso,-.62,.87,0)
 const neck=rig(torso,.36,1.12),skull=rig(neck,-.36,-1.12)
 pivot('head',skull)
 const wheels=[],legs=[],ears=[]
 pivot('deck',deck,0,0).position.y=-.286
 for(const side of ['L','R']){
   const s=side==='L'?-1:1
   const ear=pivot('ear'+side,skull,.43,1.71,s*.20)
   ear.scale.set(1.7,3.55,.65)
   ear.position.set(.523,1.69,s*.385)
   ear.rotation.order='ZXY'
   ear.rotation.x=s*.12
   ears.push(ear)
   for(const axle of ['F','B']){
    const a=axle==='F'?1:-1
    let wheel=pivot('wheel'+axle+side,deck,a*.694,.118,s*.394)
    wheel.position.y-=.286;wheels.push(wheel)
    legs.push(pivot('leg'+axle+side,dog,a*.54,0,s*.26))
   }
 }
 // The board has a rounded nose and shallow concave. Keep the paws inside it.
 dog.scale.set(1,.99,.96)
 const shade=new T.Mesh(new T.PlaneGeometry(3.55,1.55).rotateX(-pi/2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{opacity:{value:.44}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;uniform float opacity;void main(){vec2 p=(v-.5)*2.;float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.10,.055,.04,a*a*opacity);}'
 }))
 turn.add(shade)
 let last=null,roll=0,dist=0,speed=0,travel=0,cycle=0,next=7,started=null,mode=0,dir=1,face=0,rect=null,stamp=0
 const clamp=T.MathUtils.clamp,smooth=T.MathUtils.smoothstep
 function reset(){last=null;started=null;speed=travel=0;face=0;dir=1;dist=0;next=7}
 function start(time){if(started!==null||motion.matches)return;started=time;mode=cycle++%3;dist=0;next=[40,54,31][mode]}
 function trick(){start(performance.now());draw()}
 function hit(e){
   if(!rect||motion.matches)return false
   const c=canvas.getBoundingClientRect()
   return Math.abs(e.clientX-c.left-rect.x)<rect.w&&Math.abs(e.clientY-c.top-rect.y)<rect.h
 }
 const a=new T.Vector3(),b=new T.Vector3()
 function render(time,dt,clearance){
  let W=canvas.clientWidth,H=canvas.clientHeight
  if(!W||!H)return false
  let dx=last===null?0:at-last;last=at
  const still=motion.matches
  if(still)dx=0
  if(Math.abs(dx)>.001)dir=dx<0?-1:1
  const velocity=clamp(Math.abs(dx)/dt/8,0,1)
  speed+= (velocity-speed)*(1-Math.exp(-dt*12))
  travel+=Math.abs(dx);dist+=Math.abs(dx)
  if(dist>=next&&started===null&&Math.abs(dx)>.001)start(time)
  const age=started===null?0:(time-started)*.001
  const u=clamp((age-.15)/.66,0,1),arc=4*u*(1-u),phase=smooth(u,.06,.93)
  const dip=age<.15?Math.sin(pi*age/.15):age>.81&&age<1.04?Math.sin(pi*(age-.81)/.23):0
  if(age>=1.04||still)started=null
  const target=dir===1?0:-pi
  if(!arc)face+=clamp(target-face,-dt*11,dt*11)
  const small=W<761,px=clamp(Math.min(W*(small?.22:.113),H*.177),Math.min(66,W*.19),148)
  const scale=px/2.5*(1-clearance*(small?.27:.1))
  eye.left=-W/2;eye.right=W/2;eye.top=H/2;eye.bottom=-H/2;eye.updateProjectionMatrix()
  // Project the road centre into the foreground. Match the vanishing angle
  // of the painted lane while keeping the wheels inside the visible frame.
  const close=smooth(camera.position.z,7,30)
  const nominal=small?.20+.04*close:.125+.165*close
  const xFrac=nominal+((small?.111:.146)-nominal)*clearance+.016*speed*dir
  const lane=8.99
  const project=(x,v)=>v.set(x,-.047,lane).project(camera)
  project(at-1,a);project(at+1,b)
  const slopeY=clamp((b.y-a.y)/Math.max(.0001,b.x-a.x)/camera.aspect,-.23,.23)
  const projected=a.y+(xFrac*2-1-a.x)*slopeY*camera.aspect
  const base=clamp(camera.position.z<lane+1?1:(1-projected)/2,.525,1-Math.max(.062,scale*.79/H))
  const tilt=clamp(Math.atan2(camera.position.y,Math.max(1,camera.position.z-lane)),.175,.37)
  ground.position.set(W*(xFrac-.5),H*(.5-base),0)
  ground.scale.setScalar(scale)
  ground.rotation.z=slopeY
  slope.rotation.x=tilt
  turn.rotation.y=face-.16
  const height=arc*(mode===0?.97:1.26)
  air.position.y=height
  air.rotation.z=arc*(.26-.4*u)
  deck.rotation.x=mode===1?phase*pi*2:0
  deck.rotation.y=mode===2?phase*pi*2:0
  deck.rotation.z=mode===0?arc*(.52-.93*u):0
  dog.rotation.z=mode===0?deck.rotation.z*.72:0
  dog.position.y=.36+(mode===0?.12:.49)*arc
  const bend=dip*.14+speed*(.025+.016*sin(travel*2.7))
  torso.position.y=-bend
  neck.rotation.z=.065*sin(4*travel)*speed-.14*dip+.18*arc
  neck.rotation.y=-.22+.16*speed
  for(const ear of ears)ear.rotation.z=2.98-.43*speed-.36*arc+.10*dip-.08*speed*sin(travel*2)
  tail.rotation.x=.45*sin(travel*2.2)*speed
  tail.rotation.z=.65+.26*speed+.18*arc
  for(const [i,leg] of legs.entries()){
   leg.scale.y=1-bend*2.09
   leg.rotation.z=(i%2===0?1:-1)*.52*arc
   leg.position.y=arc*.12
  }
  roll=(roll-Math.abs(dx)/.17)%(2*pi)
  for(const wheel of wheels)wheel.rotation.z=roll
  shade.material.uniforms.opacity.value=.57-.31*arc
  shade.scale.setScalar(1+arc*.19)
  rect={x:W*xFrac,y:H*base-scale*(1.09+height),w:scale*1.41,h:scale*1.18}
  renderer.autoClear=false;renderer.clearDepth();renderer.render(world,eye);renderer.autoClear=true
  stamp=time
  return !still&&(started!==null||speed>.008||Math.abs(face-target)>.001)
 }
 return {render,reset,trick,hit,stats:()=>({rect,started,mode,roll,travel,stamp})}
}


const rider=makeRider()
let tick=0,ride=null,shadowX=Infinity,shadowExtent=0,visibleMask=0
function frame(time){
 queued=false
 const dt=Math.max(.006,Math.min(.11,(time-tick)/1000))
 tick=time
 if(ride&&!motion.matches){
   const f=Math.min(1,Math.max(0,(time-ride.start)/ride.duration))
   at=ride.from+(goal-ride.from)*(f*f*(3-2*f))
   if(f===1){at=goal;ride=null}
 }else at=motion.matches||Math.abs(goal-at)<.018?goal:at+(goal-at)*(1-Math.exp(-dt*10))
 const i=closest(at),n=route[i];caption(i)
 let j=at<n.x?i-1:i+1,b=route[j]||n,t=b===n?0:Math.min(1,Math.abs((at-n.x)/(b.x-n.x)))
 if(b!==n&&!wide){
 const hold=k=>k.w>26?k.w*.39:0
 t=T.MathUtils.clamp((Math.abs(at-n.x)-hold(n))/(Math.abs(b.x-n.x)-hold(b)-hold(n)),0,1)
 }
 t=t*t*(3-2*t)
 let q=pose(n),r=pose(b)
 const [v,y,elev,yaw,z,offset,clearance]=q.map((p,k)=>p+(r[k]-p)*t)
 const d=v/(2*Math.tan(camera.fov*pi/360)),h=d*cos(elev)
 camera.position.set(at+offset+h*sin(yaw),y+d*sin(elev),z+h*cos(yaw));camera.lookAt(at+offset,y,z)
 let radius=Math.max(10,v*camera.aspect*.96+9),mask=0
 for(const [index,k] of route.entries()){
 k.g.visible=Math.abs(at-k.x)<radius+k.w*.5
 if(k.g.visible)mask|=1<<index
 if(k.g.visible&&!k.built)build(k)
 }
 // Buildings and trees are stationary. Reuse their shadow map as the camera travels.
 const extent=Math.max(4,Math.min(47,v*Math.max(1,camera.aspect)*.75))
 if(mask!==visibleMask||Math.abs(shadowX-at)>.2*extent||extent>shadowExtent*.93||extent<shadowExtent*.56){
  visibleMask=mask;shadowX=at;shadowExtent=extent*1.17
  sun.position.set(at-25,37,18);sun.target.position.set(at,0,0)
  Object.assign(sun.shadow.camera,{left:-shadowExtent,right:shadowExtent,bottom:-shadowExtent,top:shadowExtent,near:.1,far:115});sun.shadow.camera.updateProjectionMatrix()
  renderer.shadowMap.needsUpdate=true
 }
 renderer.render(scene,camera)
 if(location.search.includes('qa'))window.inspectRider=rider.stats
 range.value=goal
 if(rider.render(time,dt,clearance)||at!==goal)draw()
}
const min=-1,max=x+Math.max(1,route.at(-1).w*.45)
range.min=min;range.max=max;range.step=.001
function move(v,instant=false){
 ride=null
 if(at===goal)tick=performance.now()
 goal=T.MathUtils.clamp(v,min,max)
 if(instant||motion.matches)at=goal
 draw()
}
function go(i,instant=false){
 wide=false;$('#zoom').textContent='Во всю длину'
 move(route[T.MathUtils.clamp(i,0,count-1)].x,instant)
 if(instant||motion.matches)rider.reset()
 else if(at!==goal)ride={from:at,start:performance.now(),duration:Math.min(1820,520+Math.abs(goal-at)*34)}
}
function step(s){go(closest(goal)+s)}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
$('#zoom').onclick=()=>{wide=!wide;$('#zoom').textContent=wide?'Приблизить':'Во всю длину';move(route[active].x,true)}
range.oninput=()=>move(+range.value,true)
range.onchange=()=>{if(route[closest(goal)].w<26)go(closest(goal))}
window.onkeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey||scrollY>innerHeight*.66)return
 if(e.code==='Space'&&document.activeElement===canvas&&!motion.matches){e.preventDefault();if(!e.repeat)rider.trick();return}
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}
let drag
canvas.onpointerdown=e=>{if(!e.isPrimary)return;canvas.setPointerCapture(e.pointerId);drag=[e.clientX,at,pose(route[active])[0]*camera.aspect/canvas.clientWidth,e.clientY]}
canvas.onpointermove=e=>{if(drag&&e.isPrimary)move(drag[1]+(drag[0]-e.clientX)*drag[2],true)}
canvas.onpointerup=e=>{
 if(!drag||!e.isPrimary)return
 let k=closest(drag[1]),dx=drag[0]-e.clientX
 if(Math.hypot(dx,e.clientY-drag[3])<7&&rider.hit(e)){rider.trick();drag=null;return}
 if(Math.abs(dx)>Math.min(90,canvas.clientWidth*.23)&&route[k].w<26&&closest(goal)===k)go(k+Math.sign(dx))
 else if(Math.abs(dx)>10&&route[closest(goal)].w<26)go(closest(goal))
 drag=null
}
canvas.onlostpointercapture=()=>drag=null
canvas.addEventListener('pointermove',e=>{if(!drag&&e.pointerType==='mouse')canvas.style.cursor=rider.hit(e)?'pointer':''})
motion.addEventListener('change',()=>{ride=null;at=goal;rider.reset();draw()})
canvas.addEventListener('wheel',e=>{if(e.ctrlKey||(!e.shiftKey&&Math.abs(e.deltaX)<=Math.abs(e.deltaY)))return
 e.preventDefault();move(goal+(e.deltaX||e.deltaY)*(e.deltaMode===1?16:1)*pose(route[active])[0]/canvas.clientHeight)},{passive:false})
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 camera.aspect=w/h;camera.updateProjectionMatrix()
 renderer.setDrawingBufferSize(w,h,Math.min(devicePixelRatio,1.65,Math.sqrt(1800000/(w*h))))
 draw()
}
new ResizeObserver(resize).observe(canvas)
window.onhashchange=()=>{let idx=route.findIndex(k=>k.hash===location.hash);if(idx>=0){go(idx,true);window.scrollTo(0,0)}}
ready=true;resize();go(Math.max(0,route.findIndex(n=>n.hash===location.hash)),true)
T.DefaultLoadingManager.onLoad=()=>{$('#loading').hidden=true;draw()}
if(location.search.includes('qa'))window.inspectRoad=()=>({at,goal,active,cam:camera.position.toArray(),items:route.map(n=>[n.id,n.x,n.w,n.h]),tri:renderer.info.render.triangles,calls:renderer.info.render.calls})
