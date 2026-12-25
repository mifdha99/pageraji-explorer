import { clamp } from './geo';
import type { Explorer } from './controller';
export const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
export function inputs(player: Explorer, active: () => boolean, reset: () => void, menu: () => void,
  notice: (s:string,duration:number)=>void) {
  const keys = new Set<string>(), look = new Map<number, { x: number; y: number }>();
  const stick=get('stick'),knob=get('knob'),run=get('run'),view=get('view'),eye=get('glance');
  const sensitivity=get<HTMLInputElement>('sense');
  try {sensitivity.value=localStorage.getItem('pageraji-look')||'100';}catch{}
  sensitivity.oninput=()=>{
    get('senseOut').textContent=sensitivity.value+'%';
    try {localStorage.setItem('pageraji-look',sensitivity.value);}catch{}
  };
  get('senseOut').textContent=sensitivity.value+'%';
  let joy=-1, right=0, forward=0, locked=false, sprint=false;
  let glance=-1, lx=0,ly=0, cx=0,cy=0, range=38;
  const any = (...names: string[]) => Number(names.some((name) => keys.has(name)));
  const scale=(e:PointerEvent)=>(e.pointerType==='touch'?.0075:.005)*Number(sensitivity.value)/100;
  function lock(enabled:boolean){
    locked=enabled;
    run.setAttribute('aria-pressed',String(locked));
    run.querySelector('span')!.textContent=player.riding?'Cepat':locked?'Stop':'Lari';
    run.setAttribute('aria-label',player.riding?'Kayuh cepat':locked?'Hentikan lari otomatis':'Lari otomatis');
    stick.classList.toggle('locked',enabled&&!player.riding);
  }
  function release() {
    joy=-1;
    right=forward=0;
    sprint=false;
    knob.style.transform='';
    stick.style.translate='';
    stick.classList.remove('engaged');
    run.classList.remove('boost');
  }
  function finishGlance(){
    glance=-1;
    player.looking=false;
    eye.setAttribute('aria-pressed','false');
  }
  function clear() {
    release();finishGlance();look.clear();keys.clear();lock(false);
    player.peekX=player.peekY=0;
  }
  function toggleRun(){
    if(!active()||player.portrait)return;
    if(!player.riding)player.stand();
    lock(!locked);
  }
  run.onclick=toggleRun;
  function move(e: PointerEvent) {
    if(e.pointerId!==joy || !active())return;
    const x=e.clientX-cx,y=cy-e.clientY,n=Math.hypot(x,y);
    const amount=clamp((n/range-.115)/.885,0,1);
    right=amount*x/(n||1);
    forward=amount*y/(n||1);
    sprint=!player.riding && player.stance==='stand' && y>range*1.24 && forward>.61;
    if(!player.riding){
      if(locked && forward<.56)lock(false);
      if(!locked&&sprint && y>range*2.18 && forward>.88)lock(true);
    }
    run.classList.toggle('boost',sprint);
    knob.style.transform='translate('+range*right+'px,'+(-range*forward)+'px)';
  }
  function begin(e:PointerEvent,floating:boolean){
    if(!active() || joy!==-1 || e.button!==0)return;
    joy=e.pointerId;
    stick.setPointerCapture(joy);
    const box=stick.getBoundingClientRect();
    cx=box.x+box.width/2;cy=box.y+box.height/2;
    range=box.width*.32;
    if(floating){
      const x=clamp(e.clientX,range+4,innerWidth*.43);
      const y=clamp(e.clientY,range+52,innerHeight-range-12);
      stick.style.translate=(x-cx)+'px '+(y-cy)+'px';
      cx=x;cy=y;
    }
    stick.classList.add('engaged');
    move(e);
  }
  stick.onpointerdown=e=>begin(e,false);
  stick.onpointermove=move;
  stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{
    if(e.pointerId!==joy)return;
    if(e.type!=='pointerup')lock(false);
    release();
  };
  eye.onpointerdown=e=>{
    if(!active() || player.portrait || glance!==-1)return;
    glance=e.pointerId;lx=e.clientX;ly=e.clientY;
    eye.setPointerCapture(glance);
    player.glance(0,0);
    eye.setAttribute('aria-pressed','true');
  };
  eye.onpointermove=e=>{
    if(!active() || glance!==e.pointerId)return;
    player.glance((e.clientX-lx)*scale(e)*1.7,(e.clientY-ly)*scale(e)*.84);
    lx=e.clientX;ly=e.clientY;
  };
  eye.onpointerup=eye.onpointercancel=eye.onlostpointercapture=e=>{
    if(e.pointerId===glance)finishGlance();
  };
  view.onpointerdown=e=>{
    if(!active())return;
    if(e.pointerType==='touch' && e.clientX<innerWidth*.43 && e.clientY>innerHeight*.48
      && !player.portrait && joy===-1 && stick.offsetWidth){
      begin(e,true);return;
    }
    view.setPointerCapture(e.pointerId);
    look.set(e.pointerId,{x:e.clientX,y:e.clientY});
  };
  view.onpointermove=e=>{
    const p=look.get(e.pointerId);
    if(!p||!active())return;
    const x=e.clientX,y=e.clientY;
    if(look.size===1){
      const dx=(x-p.x)*scale(e),dy=(y-p.y)*scale(e)*.73;
      if(player.looking)player.glance(dx,dy);
      else player.rotate(player.portrait?-dx:dx,dy);
    }else{
      const other=[...look.values()].find(v=>v!==p)!;
      player.dolly((Math.hypot(other.x-p.x,other.y-p.y)-Math.hypot(other.x-x,other.y-y))*.014);
    }
    p.x=x;p.y=y;
  };
  view.onpointercancel=view.onpointerup=view.onlostpointercapture=e=>{look.delete(e.pointerId);};
  view.onwheel=e=>{
    e.preventDefault();
    if(active())player.dolly(clamp(e.deltaY*.003,-.54,.54));
  };
  function stance(name:'duck'|'prone'){
    if(!active() || player.riding || player.airborne || player.portrait)return;
    lock(false);
    if(!player.posture(name))notice('Perlu ruang lebih lebar untuk tiarap.',1650);
  }
  function jump(){if(active())player.jump();}
  // React on contact even when another finger still holds the joystick.
  for(const [id,fn] of [['jump',jump],['duck',()=>stance('duck')],['prone',()=>stance('prone')]] as const){
    const button=get(id);
    button.onpointerdown=e=>{if(e.button===0)fn();};
    button.onclick=e=>{if(!e.detail)fn();};
  }
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey)return;
    if(e.code==='Escape'&&!e.repeat){e.preventDefault();menu();return;}
    if(!active())return;
    if(e.code==='AltLeft'||e.code==='AltRight'){
      e.preventDefault();player.glance(0,0);eye.setAttribute('aria-pressed','true');return;
    }
    if(e.altKey)return;
    if(/^(Space|Key[RXZ]|Equal)$/.test(e.code)){
      e.preventDefault();
      if(e.repeat)return;
      if(e.code==='KeyR')reset();
      else if(e.code==='Space')jump();
      else if(e.code==='Equal')toggleRun();
      else stance(e.code==='KeyX'?'duck':'prone');
    }
    if(/^(Key[WASDQE]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(e.code)){
      e.preventDefault();
      if(locked&&!player.riding&&/^(Key[WASD]|Arrow)/.test(e.code))lock(false);
      keys.add(e.code);
    }
  });
  addEventListener('keyup',e=>{
    keys.delete(e.code);
    if(e.code==='AltLeft'||e.code==='AltRight')finishGlance();
  });
  addEventListener('blur',clear);
  addEventListener('orientationchange',clear);
  return {
    clear,
    read(dt: number) {
      const turn=dt*2.45*(any('KeyE')-any('KeyQ'));
      if(player.looking)player.glance(turn,0);
      else player.rotate(turn,0);
      return {
        right:right+any('KeyD','ArrowRight')-any('KeyA','ArrowLeft'),
        forward:(locked&&!player.riding&&joy===-1?1:forward)+any('KeyW','ArrowUp')-any('KeyS','ArrowDown'),
        run:locked || sprint || !!any('ShiftLeft','ShiftRight'),
      };
    },
  };
}
