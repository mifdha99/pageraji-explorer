import { build } from 'esbuild';
import { readFileSync as read, writeFileSync, readdirSync } from 'node:fs';
const load = p => read(p,'utf8');
const data = (p,type) => 'data:'+type+';base64,'+read(p).toString('base64');
const dir='public/assets/';
// Never embed portrait source assets, even if accidentally copied into the asset folder.
const files=readdirSync(dir).filter(s=>!['wajah.webp','profil.webp'].includes(s.toLowerCase()));
const textures=Object.fromEntries(files.filter(s=>s.endsWith('.webp')).map(s=>[s.slice(0,-5), data(dir+s,'image/webp')]));
const village=data(dir+'desa.glb','model/gltf-binary');
const asset=data(dir+'penjelajah.glb','model/gltf-binary');
const result=await build({entryPoints:['src/main.ts'],bundle:true,minify:true,write:false,
  target:'es2022',format:'iife',define:{'import.meta.env':'{}'},
  plugins:[{name:'portable',setup(plugin){
    plugin.onLoad({filter:/audio\.js$/},args=>({contents:load(args.path).replace("assets('pagi.mp3')",'localMorning').replace("assets('senja.mp3')",'localEvening').replace("assets('radio.mp3')",'localRadio').replace("assets('warung.mp3')",'localMarket')}));
    plugin.onLoad({filter:/kit\.js$/},args=>({contents:load(args.path).replace("import.meta.env.BASE_URL + 'assets/' + name + '.webp'",'localImages[name]')}));
    plugin.onLoad({filter:/villageAssets\.ts$/},args=>({loader:'ts',contents:load(args.path).replace("assets('desa.glb')",'localVillage')}));
    plugin.onLoad({filter:/avatar\.ts$/},args=>({loader:'ts',contents:load(args.path).replace("assets('penjelajah.glb')",'localAvatar')}));
  }}]});
const css=load('src/style.css').replace('/assets/jakarta.woff2',data(dir+'jakarta.woff2','font/woff2'));
const license=files.filter(s=>s.endsWith('.txt')).map(s=>load(dir+s)).join('\n');
const script='const localVillage='+JSON.stringify(village)+',localMarket='+JSON.stringify(data(dir+'warung.mp3','audio/mpeg'))+',localEvening='+JSON.stringify(data(dir+'senja.mp3','audio/mpeg'))+',localRadio='+JSON.stringify(data(dir+'radio.mp3','audio/mpeg'))+',localMorning='+JSON.stringify(data(dir+'pagi.mp3','audio/mpeg'))+',localImages='+JSON.stringify(textures)+',localAvatar='+JSON.stringify(asset)+';'+result.outputFiles[0].text;
const html=load('index.html').replace('./icon.svg',data('public/icon.svg','image/svg+xml'))
  .replace('<link rel="stylesheet" href="./src/style.css" />',()=>'<style>'+css+'</style>')
  .replace('<script type="module" src="./src/main.ts"></script>',()=>'<script>'+script.replace(/<\/script/gi,'<\\/script')+'</script><pre hidden>'+license.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</pre>');
writeFileSync(process.argv[2]||'Pageraji-3D.html',html);
