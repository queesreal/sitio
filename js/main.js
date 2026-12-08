/* Cambiá los textos o las rutas de las imágenes en versions. El original siempre se compara con la versión elegida, nunca con la etapa anterior. */
const versions = [
  {
    "name": "ORIGINAL",
    "src": "../imgs/original.png",
    "description": "Es el punto de partida: una imagen, video o audio capturado directamente de la realidad, sin modificaciones digitales posteriores. Representa un momento auténtico, aunque factores como el encuadre, la iluminación o la perspectiva pueden influir en cómo lo percibimos."
  },
  {
    "name": "RETOQUE",
    "src": "../imgs/retoque.png",
    "description": "Es la primera intervención sobre una imagen original. Permite corregir imperfecciones, ajustar colores, modificar la iluminación o alterar pequeños detalles. Aunque conserva gran parte de la realidad, comienza a transformar su apariencia para acercarla a un resultado deseado."
  },
  {
    "name": "FILTRO",
    "src": "../imgs/filtro.png",
    "description": "Aplica efectos digitales que modifican automáticamente la apariencia de una imagen o video. Puede cambiar colores, texturas, iluminación e incluso rasgos faciales. A diferencia del retoque, permite transformaciones inmediatas que pueden alterar significativamente nuestra percepción de lo real."
  },
  {
    "name": "AVATAR",
    "src": "../imgs/avatar.png",
    "description": "Es una representación digital de una persona, real o ficticia. Puede conservar características del rostro original, pero las transforma mediante ilustración, modelado 3D o inteligencia artificial. La identidad deja de depender de una apariencia física y puede adoptar nuevas formas visuales."
  },
  {
    "name": "DEEPFAKE",
    "src": "../imgs/deepfake.png",
    "description": "Utiliza inteligencia artificial para reemplazar o recrear rostros, voces y movimientos de manera altamente realista. Permite generar contenidos en los que una persona parece decir o hacer algo que nunca ocurrió. Esta tecnología desafía nuestra capacidad de distinguir entre lo auténtico y lo manipulado."
  },
  {
    "name": "GENERACIÓN IA",
    "src": "../imgs/generacion-ia.png",
    "description": "A través de modelos de inteligencia artificial generativa, es posible crear imágenes, videos, voces y otros contenidos completamente nuevos a partir de instrucciones o datos. Ya no es necesario partir de una captura real: la tecnología puede construir personas, escenarios y situaciones que nunca existieron."
  }
];
const frame=document.getElementById('frame');
const original=document.getElementById('original');
const modified=document.getElementById('modified');
const slider=document.getElementById('slider');
const status=document.getElementById('status');
let selected=0, renderToken=0, dragId=null;
const buttons=versions.map((version,index)=>{
 const button=document.createElement('button');
 button.type='button';button.className='step';
 const orb=document.createElement('span');orb.className='orb';orb.setAttribute('aria-hidden','true');orb.textContent=String(index+1).padStart(2,'0');
 const label=document.createElement('span');label.textContent=version.name;
 button.append(orb,label);button.addEventListener('click',()=>selectVersion(index));
 document.getElementById('steps').append(button);return button;
});

const thumbnails=versions.map((version,index)=>{
 const button=document.createElement('button');button.type='button';button.className='thumbnail';
 const photo=document.createElement('img');photo.src=version.src;photo.alt='';photo.width=1672;photo.height=941;photo.draggable=false;
 const label=document.createElement('span');label.textContent=version.name;
 button.append(photo,label);button.addEventListener('click',()=>selectVersion(index));
 document.getElementById('thumbnails').append(button);return button;
});

function setSplit(value){
 const safe=Math.min(100,Math.max(0,Number(value)));
 slider.value=String(safe);frame.style.setProperty('--split',safe+'%');
 document.getElementById('percentage').value=Math.round(safe)+'%';
}
slider.addEventListener('input',()=>setSplit(slider.value));
function moveAt(event){const bounds=frame.getBoundingClientRect();setSplit((event.clientX-bounds.left)/bounds.width*100)}
frame.addEventListener('pointerdown',event=>{
 if(!frame.classList.contains('ready')||!event.isPrimary||event.button!==0)return;
 dragId=event.pointerId;frame.setPointerCapture(dragId);moveAt(event);
});
frame.addEventListener('pointermove',event=>{if(event.pointerId===dragId)moveAt(event)});
function endDrag(event){if(event.pointerId===dragId){dragId=null;if(frame.hasPointerCapture(event.pointerId))frame.releasePointerCapture(event.pointerId)}}
frame.addEventListener('pointerup',endDrag);frame.addEventListener('pointercancel',endDrag);frame.addEventListener('lostpointercapture',()=>{dragId=null});
function selectVersion(index){
 selected=index;buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
 thumbnails.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
 document.getElementById('range-control').hidden=index===0;
 document.getElementById('number').textContent=String(index+1).padStart(2,'0');
 document.getElementById('title').textContent=versions[index].name;
 document.getElementById('description').textContent=versions[index].description;
 document.getElementById('right-tag').textContent=versions[index].name;
 setSplit(50);render();
}
function loadImage(src){return new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error('No se pudo abrir la imagen.'));image.src=src})}
async function render(){
 const token=++renderToken,index=selected;
 frame.classList.remove('ready');slider.disabled=true;original.hidden=true;modified.hidden=true;
 document.getElementById('left-tag').hidden=true;
 const empty=document.getElementById('empty');empty.hidden=false;status.textContent='';
 if(!versions[0].src){empty.textContent='Cargá la foto original para empezar.';return}
 empty.textContent='Cargando…';
 try{
  const base=await loadImage(versions[0].src);if(token!==renderToken)return;
  original.src=base.src;original.hidden=false;frame.style.aspectRatio=String(base.naturalWidth/base.naturalHeight);
  empty.hidden=true;document.getElementById('left-tag').hidden=false;
  if(index===0){status.textContent='Imagen original, sin comparación.';return}
  if(!versions[index].src){status.textContent='Cargá la foto de '+versions[index].name+' para compararla con el original.';return}
  const variant=await loadImage(versions[index].src);if(token!==renderToken)return;
  modified.src=variant.src;modified.alt='Versión: '+versions[index].name;modified.hidden=false;
  frame.classList.add('ready');slider.disabled=false;
  const ratioDifference=Math.abs(base.naturalWidth/base.naturalHeight-variant.naturalWidth/variant.naturalHeight);
  status.textContent=ratioDifference>.01?'Las fotos tienen proporciones diferentes: se ajustan al mismo marco. Para una comparación precisa, usá el mismo encuadre.':'Arrastrá la línea para comparar. También podés usar el control y las flechas del teclado.';
 }catch(error){if(token===renderToken){status.textContent=error.message;empty.hidden=!original.hidden;empty.textContent='Revisá el archivo de imagen.'}}
}

selectVersion(1);
