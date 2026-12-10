// Shared enlargement controls: adjust SVG dimensions rather than browser zoom.
for (const [dialogId, imageId] of [['zoom','zoomImage'],['pzoom','pzimage']]) {
 const dialog=document.getElementById(dialogId),image=document.getElementById(imageId);
 if(!dialog||!image)continue;
 const tools=dialog.querySelector('.zoom-tools');if(!tools)continue;
 const group=document.createElement('div');group.className='image-zoom-controls';group.setAttribute('role','group');group.setAttribute('aria-label','Image zoom');
 let level=1;
 const apply=()=>{const svg=image.querySelector('svg');if(!svg)return;svg.style.width=(level*100)+'%';svg.style.height='auto';svg.style.maxWidth='none';svg.style.maxHeight='none';svg.style.display='block';percent.textContent=Math.round(level*100)+'%';minus.disabled=level<=1;plus.disabled=level>=4;};
 const make=(name,action)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=action;group.appendChild(b);return b;};
 const minus=make('−',()=>{level=Math.max(1,level-.5);apply();});minus.setAttribute('aria-label','Zoom out');
 const percent=document.createElement('span');percent.textContent='100%';percent.setAttribute('aria-live','polite');group.appendChild(percent);
 const plus=make('+',()=>{level=Math.min(4,level+.5);apply();});plus.setAttribute('aria-label','Zoom in');
 make('Fit',()=>{level=1;apply();image.scrollTop=0;image.scrollLeft=0;});
 tools.insertBefore(group,tools.lastElementChild);
 new MutationObserver(()=>{level=1;apply();image.scrollTop=0;image.scrollLeft=0;}).observe(image,{childList:true});
}
