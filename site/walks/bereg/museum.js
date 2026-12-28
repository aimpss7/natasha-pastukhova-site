import * as T from './three.module.js';
const $=s=>document.querySelector(s), canvas=$('#world'), loading=$('#loading'), mobile=matchMedia('(pointer:coarse)').matches||innerWidth<600;
const pi=Math.PI, sin=Math.sin,cos=Math.cos, V=T.Vector3, clamp=T.MathUtils.clamp;
let seed=413,rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let renderer;
try{renderer=new T.WebGLRenderer({canvas,antialias:!mobile,powerPreference:'low-power',alpha:false})}catch(e){loading.textContent='Для прогулки нужен WebGL 2. Включите аппаратное ускорение в браузере.';throw e}
renderer.setPixelRatio(Math.min(mobile?1.35:1.55,devicePixelRatio));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=true;
const camera=new T.PerspectiveCamera(60,1,.05,280), scene=new T.Scene(), loader=new T.TextureLoader();
scene.fog=new T.FogExp2(0xd3cfc6,.0091);
const sky=new T.Mesh(new T.SphereGeometry(195,52,32),new T.MeshBasicMaterial({map:tex('kloppenheim_06_puresky'),side:T.BackSide,fog:false}));
sky.rotation.y=.35;scene.add(sky);
scene.add(new T.HemisphereLight(0xe0eeff,0xeaca9f,1.38));
const sun=new T.DirectionalLight(0xffe1b4,3.16);
sun.position.set(53,35,23);sun.castShadow=true;sun.shadow.mapSize.setScalar(mobile?1536:3072);
Object.assign(sun.shadow.camera,{left:-44,right:44,top:44,bottom:-44,near:1,far:132});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.021;sun.shadow.bias=-.000095;sun.shadow.radius=1.5;scene.add(sun);
function tex(s){const t=loader.load('./textures/'+s+'.webp');t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=mobile?2:4;return t}
function mat(color,map=null,opt={}){return new T.MeshLambertMaterial({color,map:map?tex(map):null,...opt})}
const concrete=mat(0xc0b8a6,'concrete_wall_004'),white=mat(0xebebdf,'plastered_wall'),brick=mat(0xffeddb,'red_brick_03'),wood=mat(0xfff8f2,'wood_table_001'),steel=mat(0x384343),glass=mat(0x536b79),cream=mat(0xfff4db),black=mat(0x2d3536),grass=mat(0xe0f4bd,'aerial_grass_rock'),road=mat(0xe6ecff,'pavement_03'),sand=mat(0xdfd5c7,'gravelly_sand');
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
const models=await loadLand().catch(e=>{loading.textContent='Не удалось открыть модели. Откройте автономный файл Bereg.html.';throw e});
const coastStone=mat(0xfffbf4,'coast'),moss=mat(0xfffbeb,'rock_moss_set_01_diff_1k'),bark=mat(0xfffff5,'pine_tree_01_bark_diff_1k'),bole=mat(0xfff6e1,'pine_tree_01_trunk_a_diff_1k');
const stoneN=tex('rock-norm');stoneN.colorSpace=T.NoColorSpace;moss.normalMap=stoneN;moss.normalScale.set(.66,.66);
function model(i,m,x,y,z,sx,sy=sx,sz=sx,a=0){let g=models[i].clone();g.scale(sx,sy,sz);mesh(g,m,x,y,z,a)}
function stone(x,y,z,r,i=Math.floor(rnd()*6)){model(i,moss,x,y,z,r,r*(.87+.28*rnd()),r,rnd()*6.28);if(y>-.17)shadow(x,z,r*3.86,r*3.86,.003)}

const batches=new Map(),walls=[],bounds=[],artwork={},unit=new T.Matrix4(), tile=(id)=>artwork[id]??=mat(0xffffff,id,{emissive:new T.Color(.34,.34,.34),emissiveMap:null});
let frame=unit;
function transform(x,y,z,a=0){return new T.Matrix4().makeRotationY(a).setPosition(x,y,z)}
function zone(x,z,a,f){let old=frame;frame=frame.clone().multiply(transform(x,0,z,a));f();frame=old}
function solid(x,z,w,d,a=0){walls.push({inv:frame.clone().multiply(transform(x,0,z,a)).invert(),w:w/2+.24,d:d/2+.24})}
function mesh(g,m,x=0,y=0,z=0,a=0){
 g.applyMatrix4(frame.clone().multiply(transform(x,y,z,a)));
 
 let key=m;
 
 let b=batches.get(key);if(!b){b={m,p:[],uv:[],n:[],i:[]};batches.set(key,b)}
 const offset=b.p.length/3,att=g.attributes;
 for(let v of att.position.array)b.p.push(v);
 for(let v of att.uv.array)b.uv.push(v);
 for(let v of att.normal.array)b.n.push(v);
 if(g.index){for(let i of g.index.array)b.i.push(i+offset)}else for(let i=0;i<att.position.count;i++)b.i.push(i+offset);
 g.dispose();
}
function finish(){for(let m of Object.values(artwork))m.emissiveMap=m.map;
 for(const b of batches.values()){const m=b.m;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setIndex(b.i);
 const o=new T.Mesh(g,m);o.castShadow=!m.transparent&&m!==grass&&m!==road&&m!==sand;o.receiveShadow=!m.transparent;scene.add(o)}
 batches.clear()
}
function box(m,x,y,z,w,h,d,k=0,a=0){
 const g=new T.BoxGeometry(w,h,d);if(k){let uv=g.attributes.uv;for(let i=0;i<uv.count;i++){let face=i>>3;uv.setXY(i,uv.getX(i)*(face===0?d:w)/k,uv.getY(i)*(face===1?d:h)/k)}}mesh(g,m,x,y,z,a)
}
function cyl(m,x,y,z,r,h,R=r,n=12){mesh(new T.CylinderGeometry(r,R,h,n),m,x,y,z)}
function blob(m,x,y,z,w,h,d){const g=new T.DodecahedronGeometry(1,0);g.scale(w,h,d);mesh(g,m,x,y,z,rnd()*6.28)}
// Projective approximation in UV space. Reference points are measured on 600 px wide contact prints.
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

const sandstone=mat(0xeee7d8,'sandstone_blocks_04');
glass.onBeforeCompile=shader=>{
 shader.uniforms.skymap={value:sky.material.map};
 shader.fragmentShader='uniform sampler2D skymap;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 reflection = inverseTransformDirection(reflect(normalize(-vViewPosition), normal), viewMatrix);
 float row=clamp(.512+abs(reflection.y)*.28,.51,.86);
 vec3 tint=texture2D(skymap,vec2(.5+atan(reflection.x,reflection.z)/6.283,row)).rgb;
 outgoingLight=mix(outgoingLight,tint*vec3(.69,.77,.89),.5);
 #include <opaque_fragment>
 `);
};
const cuts={14:[[95,98,490,99,521,651,73,653],800],15:[[121,130,485,130,518,666,90,668],800],16:[[105,133,481,131,516,656,89,653],800],4:[[130,121,431,59,431,428,118,426],665],27:[[203,40,446,38,453,333,199,333],400],'to-grow-2':[[0,0,600,0,600,862,0,862],900]};
function apartment(x,z,a,id,w,h,d){
 zone(x,z,a,()=>{
 const H=h+.6;
 solid(0,-d/2,w,d);box(white,0,H/2,-d/2,w,H,d,3);box(sandstone,0,.305,-d/2,w+.09,.61,d+.09,3);box(steel,0,.607,-d/2,w+.13,.023,d+.14)
 box(steel,0,H+.05,-d/2,w+.32,.1,d+.32);box(concrete,0,H+.2,-d/2,w+.13,.2,d+.13,2);
 photo(id,w,h,0,h/2+.605,.012,...cuts[id]);
 for(let s of [-1,1]){
 zone(s*w/2,-d/2,s*pi/2,()=>{
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){let X=d*(i-1.5)/4,Y=.64+(j+.5)*h/4;
 box(steel,X,Y,.025,1.53,1.78,.07);box(cream,X,Y,.065,1.41,1.65,.065);
 for(let k of [-1,1])box(rnd()>.4?glass:black,X+k*.33,Y,.102,.592,1.51,.02);
 box(concrete,X,Y-.87,.1,1.63,.085,.29)}
 for(let i=0;i<=4;i++)box(concrete,0,.62+i*h/4,.01,d,.046,.048);
 cyl(steel,-s*(d/2-.23),H/2,.092,.057,H)
 })
 }
 box(concrete,-w*.23,H+.73,-d*.6,2.4,1.1,2.4,2);cyl(steel,w*.26,H+1,-2,.032,2);
 for(let i=0;i<6;i++)cyl(steel,w*(i-2.5)/5,H+.54,-.22,.018,.5);
 box(steel,0,H+.78,-.22,w,.031,.04);
 shadow(0,0,w*1.72,4);shadow(0,0,w*1.41,1.8,.019);for(let s of [-1,1])shadow(s*w/2,-d/2,4,d*1.33,.012)
 })
}
box(grass,0,-.52,18,93,1,64,4.6);box(road,0,-.05,9,6.6,.1,43,2.2);box(road,0,-.055,12,30,.1,4.2,2.2);
for(let s of [-1,1])for(let i=-12;i<30;i++)if(i<10||i>=14)box(concrete,3.35*s,.012,i+.5,.16,.085,.976);
box(sand,0,-.045,-12.88,90,.08,2.22,3);
apartment(-10.1,-2.5,.052,15,9.3,12.5,12);
apartment(10.1,-2.5,-.052,4,9.3,10.3,12);
apartment(-25,-1,.78,14,9,12,11);apartment(25,-1,-.78,16,9,12,11);
apartment(-12,29,pi-.44,27,9,10.7,12);apartment(14,29,pi+.44,'to-grow-2',8,11.4,11);
function bench(x,z,a){zone(x,z,a,()=>{
 solid(0,0,2,.56);for(let i=0;i<5;i++)box(wood,0,.48,i*.121-.24,2.12,.06,.105,1.5);
 for(let i=0;i<3;i++)box(wood,0,.68+i*.137,-.28,2.12,.119,.06);
 for(let s of [-1,1]){box(steel,s*.8,.22,0,.09,.46,.54);box(steel,s*.8,.66,-.32,.06,.67,.06)}
 shadow(0,0,3.6,1.48);shadow(0,0,2.96,1.14,.02);for(let i of [-1,1])shadow(i*.8,0,.54,.88,.023)})}
for(let s of [-1,1]){for(let z of [6,17,-7,24])bench(s*3.86,z,-s*pi/2);
 for(let z of [-10.8,2,20]){let x=3.55*s;cyl(steel,x,1.85,z,.044,3.7,.083);cyl(steel,x,.32,z,.106,.64);cyl(cream,x,3.88,z,.165,.39);cyl(steel,x,4.1,z,.19,.075);solid(x,z,.16,.16);shadow(x,z,.87,.8,.013)}}
const fox='domestication-of-foxes-1';
zone(-24,17,pi/2,()=>{box(brick,0,1.65,-.2,7,3.3,.4,2);solid(0,-.2,7,.4);photo(fox,6.5,3.25,0,1.67,.02,[0,0,600,0,600,300,0,300],300);box(steel,0,3.34,-.2,7.15,.08,.53)});
const cat='cat-in-the-grass-1';
zone(0,31,pi,()=>{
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
shadow(0,.15,16,2.2);

});
// Reflect the same sky in the water; no offscreen render pass or time-driven animation.
const lake=new T.Mesh(new T.PlaneGeometry(380,380).rotateX(-pi/2),new T.ShaderMaterial({
 uniforms:{sky:{value:sky.material.map}},
 vertexShader:'varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}',
 fragmentShader:`varying vec3 world;uniform sampler2D sky;
 float hash(vec2 p){return fract(sin(dot(mod(p,203.),vec2(27.1,17.4)))*4531.65);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 v=normalize(world-cameraPosition);vec2 p=world.xz*vec2(2.,11.);
 float w=noise(p)*.65+noise(p*2.7)*.35;
 vec3 n=normalize(vec3((noise(p.yx)-.5)*.09,1.,(w-.5)*.36));
 vec3 r=reflect(v,n);vec2 uv=vec2(atan(r.z,r.x)/6.283+.11,.5+asin(abs(r.y))/3.14159);
 
 vec3 c=mix(vec3(.024,.108,.13),texture2D(sky,uv).rgb*vec3(.49,.65,.78),clamp(.69+v.y*.8+(w-.5)*.36,.19,.9));
 float shore=length(world.xz-vec2(0.,-32.));
 float pier=(1.-smoothstep(1.3,3.2,abs(world.x-.4)))*smoothstep(-27.,-25.,world.z)*(1.-smoothstep(-14.,-12.,world.z));
 c*=.47+.53*smoothstep(5.4,8.15,shore);
 c*=1.-.52*pier;
 c*=.56+.44*smoothstep(13.5,16.3,-world.z);
 c+=vec3(.8,.71,.53)*smoothstep(.885,.974,w)*.6;
 
 gl_FragColor=vec4(mix(c,vec3(.78,.76,.66),smoothstep(55.,145.,distance(cameraPosition,world))),1.);
 #include <colorspace_fragment>
 }`
}));lake.position.y=-.63;scene.add(lake);
const blue=mat(0x10a8bc),ivory=mat(0xfffcf4);
// Gently sloped bed with a submerged rim. The diffuse tile is expressed in metres.
const islandZ=-32;
{
 let g=new T.CircleGeometry(7.5,64);g.rotateX(-pi/2);
 let bed=new T.PlaneGeometry(15,15,46,46).rotateX(-pi/2),p=bed.attributes.position,uv=bed.attributes.uv;
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z)+.12*sin(x*2+z)+.17*cos(x*1.4-z*2.7);
 let h=-.028-Math.pow(Math.max(0,r-4.9),1.4)*.33;
 if(Math.abs(x)<1.6&&z>4&&z<5.96)h=-.032;
 p.setY(i,h);uv.setXY(i,x/3.5,z/3.5)
 }
 bed.computeVertexNormals();mesh(bed,grass,0,0,islandZ);g.dispose();
}
for(let i=0;i<26;i++){
 const a=i/26*2*pi,r=5.96+rnd()*.41;if(cos(a)>.964)continue;
 if(i%4===0)model(6,coastStone,r*sin(a),-.56,islandZ+r*cos(a),.82,.85,.77,a);
 else stone(r*sin(a),-.41,islandZ+r*cos(a),.45+rnd()*.62)
}
for(let i=0;i<42;i++){
 let x=(i-20.5)*1.78;
 if(Math.abs(x)<1.84)continue;
 if(i%5===0)model(6,coastStone,x,-.62,-14.5,1.4,.84,.93,rnd()*pi);
 else stone(x,-.39,-14.2-rnd()*.49,.5+rnd()*.63)
}

for(let i=0;i<64;i++){let z=-13-i*.213;box(wood,0,-.036,z,2.7,.1,.203,2.6);
 if(i%8===0)for(let s of [-1,1]){cyl(wood,s*1.29,.09,z,.071,1.85,.083);cyl(steel,s*1.29,1.014,z,.078,.05)}}

for(let s of [-1,1]){
 box(steel,1.27*s,-.2,-19.8,.19,.28,13.8);
 for(let i=0;i<8;i++){
 let z=-13-i*1.704;
 box(steel,1.29*s,.26,z,.18,.11,.18);
 cyl(steel,1.29*s,-.44,z,.115,.85);
 shadow(1.29*s,z,.34,.65,.023)
 }
}
for(let s of [-1,1]){box(wood,1.29*s,.98,-19.8,.127,.092,13.8,4);for(let y of [.42,.65])box(steel,1.29*s,y,-19.8,.014,.014,13.8)}
zone(0,islandZ,0,()=>{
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
});
// Open pavilion with a passable door, mural, cedar battens and pendant lamps.
const shiva='shiva-and-his-tiger-1';
const warm=new T.MeshBasicMaterial({color:0xffe6aa});
zone(14,12,-pi/2,()=>{
 box(wood,0,-.045,-4.5,10,.14,9,2.4);box(brick,0,2.47,-9,10,5,.3,2.5);solid(0,-9,10,.32);
 for(let s of [-1,1]){
 box(brick,s*4.92,2.47,-4.5,.26,5,9,2.5);solid(s*4.92,-4.5,.26,9);
 box(wood,s*3.48,2.24,0,3.15,4.52,.25,2.2);solid(s*3.48,0,3.15,.25);
 for(let i=0;i<19;i++)box(wood,s*(1.97+i*.167),2.27,.14,.073,4.54,.122,2);
 box(steel,s*1.87,1.85,.1,.11,3.72,.17);
 box(wood,s*2.88,.5,-5.6,1.65,.18,.64,1.5);solid(s*2.88,-5.6,1.64,.64);
 for(let i of [-1,1])box(steel,s*2.88+i*.64,.21,-5.6,.09,.48,.56)
 }
 box(black,0,4.05,0,3.84,.93,.27);box(steel,0,4.71,-4.38,10.71,.32,10.18);
 box(wood,0,4.51,-4.38,10.58,.08,10.1,3.1);
 
shadow(0,-8.79,14,2.4,.039);
for(let s of [-1,1]){
 shadow(s*2.88,-5.6,2.82,1.36,.039);
 shadow(s*2.88,-5.6,2.36,1.16,.041);
 shadow(s*4.82,-4.5,2.3,13,.04);
 box(wood,s*4.73,.19,-4.5,.1,.38,8.7,2.2)
}
for(let i=0;i<6;i++)box(black,0,4.36,-i*1.59,9.69,.2,.11);
 photo(shiva,7.97,4.36,0,2.23,-8.836,[12,10,514,45,513,276,14,285],411);
 box(wood,0,.123,-8.64,9.56,.21,.33);
 photo('shiva-and-his-tiger-3',4.38,2.84,-4.776,2.15,-3.65,[0,0,600,0,600,401,0,401],402,pi/2);
 for(let x of [-3.35,0,3.35]){
 cyl(steel,x,4.06,-6.7,.018,.8);cyl(steel,x,3.7,-6.7,.1,.23,.195);cyl(warm,x,3.565,-6.7,.185,.05)
 }
 let light=new T.PointLight(0xffd5a4,30,7.4,1.5);light.position.set(19,3.3,12);scene.add(light);
});
// A stone with the original painted field mapped onto its upper face.
const pebble='anadyr-2022-1';
zone(5.65,7.88,-.7,()=>{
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
 for(let i=0;i<28;i++){let a=rnd()*pi*2;let r=1.48+rnd()*.42;
 if(i%3===0)stone(r*sin(a),-.045,r*cos(a),.095+rnd()*.13);
 else plantEdge(r*sin(a),r*cos(a))}
});
function plantEdge(x,z){shadow(x,z,.44,.38,.003)}

// Profiles manually traced from the four objects in work34. Radius varies along each trunk.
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
zone(-14.3,12,pi/2,()=>{
 idol(-3.3,-1.45,193,116,343,[192,192,192,193,194,194,194,194,195,195,195,194,194,194,195,195,194,194],[14,15,10,19,21,20,19,19,22,17,21,14,22,19,21,21,20,18]);
 idol(-1.15,.2,258,136,321,[256,253,252,253,254,254,255,255,255,256,257,258,258,258,258,258],[8,10,11,14,15,15,18,17,18,19,18,17,16,16,16,15]);
 idol(1.05,-.65,350,112,345,[349,350,351,351,350,351,351,351,350,350,350,350,350,350,350,350,350],[3,12,14,16,17,18,18,16,20,19,23,20,21,21,21,20,19]);
 idol(3.43,-1.68,403,117,330,[406,404,403,402,402,402,402,402,402,402,402,402,403,403,403,403],[8,12,18,20,19,18,17,19,21,21,20,20,17,22,23,23])
});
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
// The tree line uses the same understory canopy as nearby trees, without branch geometry.
for(let side of [-1,1]){
 for(let i=0;i<36;i++)tree(side*(28+rnd()*14),-10+rnd()*54,7+rnd()*11,rnd()>.45?1:0,true);
 for(let i=0;i<16;i++)tree(side*(1+rnd()*33),37+rnd()*8,8+rnd()*8,1,true);
 for(let [x,z,h,t] of [[5.1,-8.8,8,0],[4.4,-12,5.6,1],[9.1,18.3,9.2,0],[11.3,17.5,5,1],[19.4,5.1,10.5,0],[18.8,20.8,8.5,0],[23,21,6,1],[27,14,10,0],[26,20,11,0],[7.06,29.3,5,1]]){
 if(side<0&&x>8&&x<12)continue;tree(side>0&&x>8&&x<12?x+10:side*x,z,h,t)
 }
}
for(let i=0;i<23;i++){
 let X=-17-rnd()*5,Z=4.4+rnd()*9.7;
 tree(X,Z,6+rnd()*8,i%3===0?1:0,i>9)
}
for(let i=-16;i<17;i++){let g=new T.SphereGeometry(1,13,9);g.scale(24,5.6+1.6*sin(i*.91)+rnd()*2.4,12);mesh(g,distantPines,i*7,-2.38,-86-rnd()*11)}

for(let j=-13;j<14;j++){
 let g=new T.SphereGeometry(1,14,9);
 g.scale(16,2.4+sin(j*.8)*.49,6);
 mesh(g,distantPines,j*8,-1.23,-79+sin(j*.8)*1.8)
}

for(let i=0;i<170;i++){
 let X=rnd()*186-93;
 tree(X,-81+rnd()*3.9,3.6+sin(X*.24)*1.6+rnd()*3.64,1,true,-1.27)
}

tree(-8.6,15.2,9.5,0);tree(8.7,15.3,10,0);

// Low grasses, clustered rather than uniformly scattered.
let reed=(()=>{let c=document.createElement('canvas');c.width=256;c.height=384;let ctx=c.getContext('2d');
 for(let i=0;i<94;i++){
 let x=52+rnd()*152,y=52+rnd()*291,b=(rnd()-.5)*140;ctx.fillStyle=['#a99d51','#95a159','#7e9047','#5c7531','#374c29'][i%5];
 ctx.beginPath();ctx.moveTo(x,384);ctx.quadraticCurveTo(x+b*.5,250,x+b,y);ctx.quadraticCurveTo(x+b*.55,247,x+6,384);ctx.fill()
 }
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return mat(0xe9f9e6,null,{map:t,side:T.DoubleSide,alphaTest:.32})
})();
function plant(x,z,h,y=0){const a=rnd()*pi;for(let j=0;j<2;j++)mesh(new T.PlaneGeometry(h*1.54,h),reed,x,y+h*.45,z,a+j*pi/2)}
for(let s of [-1,1])for(let i=0;i<165;i++){
 let cx=s*(3.74+rnd()**1.7*21),cz=-12.3+rnd()*42;
 if((cz>8.85&&cz<15.2&&Math.abs(cx)<24)||cz>6.2&&cz<19&&cx>13&&cx<24||cz>-.8&&cz<8&&Math.abs(cx)>6.3&&Math.abs(cx)<10.3)continue;
 let height=.12+rnd()**2*.44;
 for(let j=0;j<6;j++){let x=cx+(rnd()-.5)*2,z=cz+rnd()*1.75;if(Math.abs(x)>3.52)plant(x,z,height*(.45+rnd()*.68),-.035)}
}
for(let i=0;i<184;i++){
 let a=rnd()*pi*2,R=3.1+rnd()*2.58;if(cos(a)<.89)plant(R*sin(a),islandZ+R*cos(a),.28+rnd()*.6,-.08)
}
for(let i=0;i<24;i++){
 let a=rnd()*pi*2,x=3.8+rnd()*2;if(cos(a)>.9)continue;
 stone(x*sin(a),-.08,islandZ+x*cos(a),.16+rnd()*.28)
}
for(let j=0;j<18;j++){
 let x=-18+rnd()*6,z=9+rnd()*6;
 if(x>-16&&z>10&&z<14)continue;
 stone(x,-.06,z,.13+rnd()*.47)
}


finish();
const locations=[
 ['Аллея муралов',null,'',0,17,0,-12,7.9],
 ['Цикл Луны',15,'Певек, 2022',-3.1,13,-10,-2.5,6.3],
 ['Морские камушки',4,'Анадырь, 2022',2.4,11.4,10,-2.5,5.6],
 ['Маяк',73,'Екатеринбург, 2025',.7,-14,0,-32,6.65],
 ['Деревянные идолы',29,'Екатеринбург, 2022',-6.75,12,-14.5,12,2],
 ['Шива и его тигр',shiva,'Екатеринбург, 2020',15.8,12,23,12,2.1],
 ['Доместикация лис',fox,'Новосибирск, 2017',-18.2,17,-24,17,1.66],
 ['Кошка в высокой траве',cat,'Екатеринбург, 2019',0,19,0,31,2.9],
 ['Морошка',27,'Анадырь, 2022',-4.3,15.2,-12,29,5.75],
 ['Растить','to-grow-2','Альметьевск, 2018',5.9,15.5,14,29,6],
 ['Красная собака',pebble,'Анадырь, 2022',4.79,8.94,5.65,7.88,.36]
];
let selected=0,yaw=0,pitch=0,ready=false,waiting=false,frames=0;
function resize(){
 let ratio=innerWidth/innerHeight;
 camera.aspect=ratio;camera.fov=ratio<.8?81:60;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false);invalidate()
}
function place(i){
 selected=(i+locations.length)%locations.length;
 let [name,photo,city,x,z,X,Z,Y]=locations[selected];
 const narrow=camera.aspect<.8;
 if(narrow){
 switch(selected){
 case 0:x=2.2;z=19.5;X=-6.1;Z=-5;Y=8.2;break;
 case 1:x=-3;z=16;break;
 case 2:x=2.85;z=15.7;break;
 case 4:x=-1;break;
 case 5:x=12.65;break;
 case 6:x=-14.2;break;
 case 7:z=12;break;
 case 8:x=-1.3;z=10;break;
 case 9:x=2.2;z=11;break;
 case 10:x=3.83;z=9.97;break;
 }
 }
 camera.position.set(x,selected===10?2.61:1.72,z);yaw=Math.atan2(x-X,z-Z);pitch=Math.atan2(Y-camera.position.y,Math.hypot(X-x,Z-z));
 $('#current').innerHTML='<span>'+String(selected+1).padStart(2,'0')+' / '+locations.length+'</span>'+name;
 $('#view').hidden=!photo;
 [...$('#links').children].forEach((b,j)=>b.setAttribute('aria-current',j===selected?'true':'false'));invalidate()
}
for(let [i,[name,img]] of locations.entries()){
 let b=document.createElement('button');b.innerHTML='<img alt="" src="./textures/'+(img||14)+'.webp">'+name;b.onclick=()=>{$('#route').close();place(i)};$('#links').append(b)
}
$('#menu').onclick=$('#current').onclick=()=>{$('#route').showModal();release()};

$('#view').onclick=()=>showOriginal(selected);
function showOriginal(i,alternate){
 let [name,img,city]=locations[i];if(alternate)img=alternate;$('#original img').src='./textures/'+img+'.webp';$('#original img').alt=name;$('#original b').textContent=name;$('#original p').textContent=city;$('#original').showModal();release()};
for(let d of document.querySelectorAll('dialog')){d.querySelector('button').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()})}
$('#prev').onclick=()=>place(selected-1);$('#next').onclick=()=>place(selected+1);
const keys=new Set(),stick=$('#stick'),knob=$('#knob');let padX=0,padY=0,last=0;
function release(){keys.clear();padX=padY=0;knob.style.transform='none'}
function ok(x,z){
 if(Math.abs(x)>32||z>38)return false;
 if(z< -13&&Math.abs(x)>1.05&&Math.hypot(x,z-islandZ)>5.44)return false;
 if(z<islandZ-5.3)return false;
 let p=new V();
 for(let b of walls){p.set(x,0,z).applyMatrix4(b.inv);if(Math.abs(p.x)<b.w&&Math.abs(p.z)<b.d)return false}
 return true
}
function control(surface,onMove,stop){
 let ptr=null,x=0,y=0;
 surface.onpointerdown=e=>{if(ptr!==null)return;surface.setPointerCapture(ptr=e.pointerId);x=e.clientX;y=e.clientY;onMove(e,0,0)};
 surface.onpointermove=e=>{if(e.pointerId!==ptr)return;onMove(e,e.clientX-x,e.clientY-y);x=e.clientX;y=e.clientY;invalidate()};
 surface.onlostpointercapture=surface.onpointercancel=e=>{if(ptr!==e.pointerId)return;ptr=null;stop?.()}
}
control(canvas,(e,x,y)=>{const s=1.9/Math.max(420,Math.min(innerWidth,innerHeight));yaw-=x*s;pitch=clamp(pitch-y*s,-1.34,1.4)});
control(stick,e=>{let b=stick.getBoundingClientRect(),dx=e.clientX-b.x-b.width/2,dy=e.clientY-b.y-b.height/2,h=Math.max(35,Math.hypot(dx,dy));padX=dx/h;padY=-dy/h;knob.style.transform='translate('+padX*32+'px,'+-padY*32+'px)';invalidate()},release);

const pick=new T.Raycaster(),ids={15:1,14:1,16:1,4:2,21:3,23:3,73:3,34:4,[shiva]:5,'shiva-and-his-tiger-3':5,[fox]:6,[cat]:7,27:8,'to-grow-2':9,[pebble]:10};
let tap;
canvas.addEventListener('pointerdown',e=>{tap=[e.clientX,e.clientY]});
canvas.addEventListener('pointerup',e=>{
 if(!tap||Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>5)return;
 pick.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera);
 const hit=pick.intersectObjects(scene.children,false).find(o=>o.object.material&&(!o.object.material.transparent||o.object.material===artwork[pebble])&&!o.object.material.alphaTest);
 if(hit){let k=Object.keys(artwork).find(k=>artwork[k]===hit.object.material);if(ids[k])showOriginal(ids[k],['14','16','shiva-and-his-tiger-3'].includes(k)?k:null)}
});
window.addEventListener('blur',release);
window.addEventListener('keydown',e=>{if($('dialog[open]')||!['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))return;e.preventDefault();keys.add(e.code);invalidate()});
window.addEventListener('keyup',e=>keys.delete(e.code));
function invalidate(){if(!ready||waiting)return;waiting=true;requestAnimationFrame(render)}
function render(t){
 waiting=false;let dt=t-last>180?1/45:Math.min((t-last)/1000,.065);last=t;
 let key=k=>+keys.has(k),f=padY+key('KeyW')-key('KeyS')+key('ArrowUp')-key('ArrowDown'),r=padX+key('KeyD')-key('KeyA');
 yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*1.52;
 let v=dt*4.8/Math.max(1,Math.hypot(f,r)),p=camera.position;
 const dx=(r*cos(yaw)-f*sin(yaw))*v,dz=(-r*sin(yaw)-f*cos(yaw))*v;
 if((f||r)&&p.y!==1.72)p.y=Math.max(1.72,p.y-dt*1.6);if(ok(p.x+dx,p.z))p.x+=dx;if(ok(p.x,p.z+dz))p.z+=dz;
 camera.rotation.set(pitch,yaw,0,'YXZ');sky.position.copy(p);renderer.render(scene,camera);renderer.shadowMap.autoUpdate=false;frames++;
 loading.hidden=true;
 if(keys.size||padX||padY)invalidate()
}
window.addEventListener('resize',resize);
resize();place(0);
T.DefaultLoadingManager.onLoad=()=>{ready=true;renderer.shadowMap.needsUpdate=true;invalidate()};
if(location.search.includes('qa'))window.inspectMuseum=()=>({position:camera.position.toArray(),yaw,pitch,frames,selected,draw:renderer.info.render.calls,triangles:renderer.info.render.triangles,textures:renderer.info.memory.textures,ratio:renderer.getPixelRatio(),valid:ok(camera.position.x,camera.position.z)});



