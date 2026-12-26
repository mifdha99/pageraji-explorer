import { get } from './input';

// Hide the artwork, not the action hit areas. Preserve active pointer capture,
// locked running, the current camera and all controls when changing modes.
export function cleanScreen(active:()=>boolean, view:HTMLCanvasElement) {
  const toggle=get<HTMLButtonElement>('visibility');
  const hint=get('cleanHint');
  const startHidden=get<HTMLInputElement>('startHidden');
  const body=document.body;
  let clean=false, timer=0;
  type Tap={x:number;y:number;at:number;id:number};
  let down:Tap|undefined,prev:Tap|undefined;
  const pointers=new Set<number>();
  const forget=()=>{down=prev=undefined;pointers.clear();};
  function set(next:boolean,showHint=false) {
    clean=next;forget();
    body.classList.toggle('clean',next);
    toggle.setAttribute('aria-pressed',String(next));
    toggle.setAttribute('aria-label',next?'Tampilkan kontrol':'Sembunyikan kontrol untuk rekam layar');
    toggle.blur();
    window.clearTimeout(timer);
    hint.hidden=true;
    if(next&&showHint){
      hint.hidden=false;
      timer=window.setTimeout(()=>{hint.hidden=true;},1550);
    }
  }
  toggle.onclick=()=>{if(active())set(!clean,!clean);};
  window.addEventListener('keydown',e=>{
    if(!active() || e.repeat || e.ctrlKey || e.metaKey || e.altKey)return;
    if(e.code==='KeyH' || (clean && e.code==='Escape')){
      e.preventDefault();e.stopImmediatePropagation();
      set(!clean);
    }
  },true);
  // A deliberate double tap on the world restores the UI. Pinching, turning
  // the camera and touching action buttons must not end the recording mode.
  const near=(a:Tap,e:PointerEvent,r:number)=>Math.hypot(a.x-e.clientX,a.y-e.clientY)<=r;
  window.addEventListener('pointerdown',e=>{
    if(!clean||!active())return;
    pointers.add(e.pointerId);
    if(pointers.size!==1 || e.target!==view || !e.isPrimary || e.button!==0){
      down=prev=undefined;
      return;
    }
    down={x:e.clientX,y:e.clientY,at:e.timeStamp,id:e.pointerId};
  },true);
  window.addEventListener('pointermove',e=>{
    if(down?.id===e.pointerId&&!near(down,e,13))down=prev=undefined;
  },true);
  window.addEventListener('pointerup',e=>{
    pointers.delete(e.pointerId);
    const start=down;
    down=undefined;
    if(!start || start.id!==e.pointerId || !clean || !active() ||
       !near(start,e,13) || e.timeStamp-start.at>280)return;
    if(prev && start.at-prev.at<=400 && near(prev,e,38))set(false);
    else prev={...start,at:e.timeStamp};
  },true);
  window.addEventListener('pointercancel',forget,true);
  window.addEventListener('blur',forget);
  document.addEventListener('visibilitychange',forget);
  return {start:()=>set(startHidden.checked),restore:()=>set(false)};
}
