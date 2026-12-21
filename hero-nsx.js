(() => {
 'use strict';
 const vehicle=document.getElementById('vehicle'),visual=document.getElementById('nsx-visual'),host=document.getElementById('nsx-live-host');
 if(!vehicle||!visual||!host)return;
 const T=window.IPHeroThree, reduce=matchMedia('(prefers-reduced-motion: reduce)');
 // The local image preview is the default, including file:// and unsupported WebGL.
 if(!T||location.protocol==='file:'||reduce.matches)return;
 const night=()=>document.body.classList.contains('night');
 const paused=()=>document.body.classList.contains('paused')||reduce.matches;
 const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
 // Original v1.2.1 camera rotation limits.
 const MAX_YAW=.25, MAX_PITCH=.11;
 const key=s=>s.replace(/[^a-zA-Z0-9]/g,'').toLowerCase();
 let renderer,scene,camera,environment,car,box,center,length,depth,clip,channels=[],wheels=[];
 let visible=true,failed=false,loaded=false,frameId=0,last=0,pose=.3,goal=night()?.39:.30,yaw=0,pitch=0,goalYaw=0,goalPitch=0,spin=0,drag=null,ro=null,io=null;
 let needsDraw=true,theme=night();
 function fallback(){
   if(failed)return;failed=true;cancelAnimationFrame(frameId);ro?.disconnect();io?.disconnect();
   visual.dataset.heroState='preview';vehicle.removeAttribute('data-rotatable');vehicle.removeAttribute('data-dragging');
   if(renderer){renderer.domElement.remove();renderer.dispose();environment?.dispose();}
 }
 function installScene(){
   renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:false});
   renderer.setClearColor(0,0);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));
   renderer.toneMapping=T.ToneMapping;renderer.toneMappingExposure=night()?.85:1.03;
   renderer.domElement.setAttribute('aria-hidden','true');host.append(renderer.domElement);
   renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback();},{once:true});
   scene=new T.Scene();camera=new T.OrthographicCamera(-1,1,1,-1,.01,40);
   const gen=new T.PMREMGenerator(renderer),studio=new T.RoomEnvironment();
   try{environment=gen.fromScene(studio,.04);scene.environment=environment.texture;scene.environmentIntensity=.88;}finally{studio.dispose();gen.dispose();}
   const keyLight=new T.DirectionalLight(0xfff5e9,2.4);keyLight.position.set(-3,5,2.5);
   const fill=new T.DirectionalLight(0xe0e8ff,.65);fill.position.set(-2,2,-4);
   scene.add(keyLight,fill,new T.HemisphereLight(0xf4f4ff,0x727477,.8));
 }
 function applyPose(p){
   if(!clip)return;
   const time=clip.duration*p;
   for(const track of channels){
     const value=track.interpolant.evaluate(time);
     track.object[track.property].fromArray(value);
   }
   car.updateMatrixWorld(true);
 }
 function configureTracks(gltf){
   clip=gltf.animations[0];if(!clip)throw Error('Headlight animation missing');
   for(const tr of clip.tracks){
     const dot=tr.name.lastIndexOf('.'),name=tr.name.slice(0,dot),property=tr.name.slice(dot+1);
     const object=car.getObjectByName(name);
     if(object&&['position','quaternion','scale'].includes(property)&&object[property]?.fromArray){
       channels.push({object,property,interpolant:tr.createInterpolant()});
     }
   }
   if(!channels.length)throw Error('Could not bind headlight animation');
 }
 function createWheelPivots(){
   car.updateMatrixWorld(true);
   const targets=[];
   car.traverse(node=>{if(/^circle00[1-4]$/.test(key(node.name)))targets.push(node);});
   for(const wheel of targets){
     const b=new T.Box3().setFromObject(wheel);
     if(b.isEmpty())continue;
     const local=car.worldToLocal(b.getCenter(new T.Vector3()));
     const pivot=new T.Group();pivot.name='IP visual wheel pivot';pivot.position.copy(local);
     car.add(pivot);pivot.updateMatrixWorld(true);pivot.attach(wheel);wheels.push(pivot);
   }
   vehicle.dataset.wheelCount=String(wheels.length);
 }
 function resize(){
   if(!loaded||failed)return;
   const w=host.clientWidth,h=host.clientHeight;
   if(!w||!h)return;
   renderer.setSize(w,h,false);
   // Orthographic side view matches the paired Blender image fallbacks.
   const width=length/.90,aspect=w/h;
   camera.left=-width/2;camera.right=width/2;camera.top=width/aspect/2;camera.bottom=-camera.top;
   camera.updateProjectionMatrix();needsDraw=true;
 }
 function updateCamera(){
   const radius=Math.max(4,length*2.7),cp=Math.cos(pitch);
   camera.position.set(center.x-radius*cp*Math.cos(yaw),center.y+radius*Math.sin(pitch),center.z+radius*cp*Math.sin(yaw));
   camera.up.set(0,1,0);camera.lookAt(center);camera.updateMatrixWorld(true);
 }
 function draw(){
   if(!loaded||failed||!visible||!host.clientWidth||!host.clientHeight)return;
   updateCamera();applyPose(pose);
   if(renderer.getContext().isContextLost()){fallback();return;}
   renderer.render(scene,camera);
   visual.dataset.heroState='live';vehicle.dataset.rotatable='true';
   needsDraw=false;
 }
 function loop(now){
   if(failed)return;
   frameId=requestAnimationFrame(loop);
   const dt=last?Math.min((now-last)/1000,.05):0;last=now;
   if(!loaded||!visible)return;
   const nextTheme=night();
   if(nextTheme!==theme){theme=nextTheme;goal=theme?.39:.30;renderer.toneMappingExposure=theme?.85:1.03;needsDraw=true;}
   // A pause stops the repeating motion, not explicit theme or drag actions.
   if(!paused()&&dt&&wheels.length){spin=(spin+dt*Math.PI*2/1.8)%(Math.PI*2);for(const w of wheels)w.rotation.x=spin;needsDraw=true;}
   const mix=Math.min(1,dt*13);
   if(Math.abs(goal-pose)>.0001){pose+=(goal-pose)*mix;needsDraw=true;}else if(pose!==goal){pose=goal;needsDraw=true;}
   if(Math.abs(goalYaw-yaw)>.0002||Math.abs(goalPitch-pitch)>.0002){yaw+=(goalYaw-yaw)*mix;pitch+=(goalPitch-pitch)*mix;needsDraw=true;}
   else if(yaw!==goalYaw||pitch!==goalPitch){yaw=goalYaw;pitch=goalPitch;needsDraw=true;}
   if(needsDraw)try{draw();}catch(e){console.warn('NSX preview fallback',e);fallback();}
 }
 function down(e){
   if(!loaded||failed||e.button!==0)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:goalYaw,pitch:goalPitch,moved:false};
   if(e.pointerType!=='touch')vehicle.setPointerCapture(e.pointerId);
 }
 function move(e){
   if(!drag||drag.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.moved&&Math.abs(dx)+Math.abs(dy)<4)return;
   // Preserve normal vertical touch scrolling; horizontal touch is enough to rotate.
   if(e.pointerType==='touch'&&!drag.moved&&Math.abs(dy)>Math.abs(dx))return;
   drag.moved=true;vehicle.dataset.dragging='true';
   if(e.cancelable)e.preventDefault();
   goalYaw=clamp(drag.yaw-dx*.003,-MAX_YAW,MAX_YAW);
   if(e.pointerType!=='touch')goalPitch=clamp(drag.pitch+dy*.002,0,MAX_PITCH);
   needsDraw=true;
 }
 function up(e){if(!drag||drag.id!==e.pointerId)return;drag=null;vehicle.removeAttribute('data-dragging');if(vehicle.hasPointerCapture(e.pointerId))vehicle.releasePointerCapture(e.pointerId);}
 vehicle.addEventListener('pointerdown',down);
 vehicle.addEventListener('pointermove',move);
 vehicle.addEventListener('pointerup',up);
 vehicle.addEventListener('pointercancel',up);
 vehicle.addEventListener('lostpointercapture',up);
 vehicle.addEventListener('dblclick',()=>{goalYaw=goalPitch=0;needsDraw=true;});
 vehicle.addEventListener('keydown',e=>{
   if(!loaded||failed)return;
   if(e.key==='ArrowLeft')goalYaw=clamp(goalYaw-.045,-MAX_YAW,MAX_YAW);
   else if(e.key==='ArrowRight')goalYaw=clamp(goalYaw+.045,-MAX_YAW,MAX_YAW);
   else if(e.key==='ArrowUp')goalPitch=clamp(goalPitch+.035,0,MAX_PITCH);
   else if(e.key==='ArrowDown')goalPitch=clamp(goalPitch-.035,0,MAX_PITCH);
   else if(e.key==='Home')goalYaw=goalPitch=0;
   else return;
   e.preventDefault();needsDraw=true;
 });
 reduce.addEventListener?.('change',e=>{if(e.matches)fallback();});
 async function start(){
   try{
     installScene();
     let timeout;
     const gltf=await Promise.race([new T.GLTFLoader().loadAsync('assets/nsx-licensed.glb'),new Promise((_,rej)=>{timeout=setTimeout(()=>rej(Error('Model loading timed out')),16000)})]).finally(()=>clearTimeout(timeout));
     if(failed)return;
     car=gltf.scene;scene.add(car);configureTracks(gltf);
     pose=goal=night()?.39:.30;theme=night();applyPose(pose);
     box=new T.Box3().setFromObject(car);
     if(box.isEmpty())throw Error('Empty car');
     center=box.getCenter(new T.Vector3());length=box.getSize(new T.Vector3()).z;depth=box.getSize(new T.Vector3()).x;
     if(!(length>0&&depth>0))throw Error('Invalid dimensions');
     createWheelPivots();
     loaded=true;resize();
     if('ResizeObserver' in window){ro=new ResizeObserver(resize);ro.observe(host);}
     if('IntersectionObserver' in window){io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible){needsDraw=true;resize();}});io.observe(vehicle);}
     draw();frameId=requestAnimationFrame(loop);
   }catch(e){console.warn('NSX preview fallback',e);fallback();}
 }
 if('requestIdleCallback' in window)requestIdleCallback(start,{timeout:1200});else setTimeout(start,150);
})();
