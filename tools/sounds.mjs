// Prepares sounds for the game. Needs Node, and ffmpeg for the conversion step.
//   node tools/sounds.mjs      converts anything new in masters/, then lists sfx/ in sfx/sounds.json
// One-shots become MP3. Loops become FLAC, because MP3 adds a short gap at the loop point. So do recordings with cuts, to keep the timing exact.
import{readdirSync,readFileSync,writeFileSync,existsSync,statSync,mkdirSync}from'node:fs';
import{spawnSync}from'node:child_process';
import{fileURLToPath}from'node:url';
import{join,dirname}from'node:path';
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),sfx=join(root,'sfx'),masters=join(root,'masters'),out=join(sfx,'sounds.json');
const KINDS=/\.(flac|wav|ogg|m4a|mp3)$/i,html=readFileSync(join(root,'index.html'),'utf8');
const names=new Set(html.slice(html.indexOf('const CAT=new Map(`')+19,html.indexOf('`.split',html.indexOf('const CAT=new Map(`'))).split('\n').map(l=>l.split('|')[0]));
const base=f=>f.replace(/\.[^.]+$/,'').replace(/[_-]\d{1,3}$/,'').toLowerCase().replace(/[\s-]+/g,'_'),known=f=>f=='wilhelm.mp3'||names.has(base(f))||names.has(base(f).replace(/_(loop|tail)$/,''));
const walk=(d,p='')=>readdirSync(join(d,p),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d,join(p,e.name)):[join(p,e.name)]);
// Kept from the last run: "mix" holds levels, "cuts" lists the start of each round (ms) in a recording of automatic fire
let mix={},cuts={};try{({mix={},cuts={}}=JSON.parse(readFileSync(out,'utf8')))}catch{}
mkdirSync(sfx,{recursive:true});let made=0,odd=[];
if(existsSync(masters)){const l=walk(masters).filter(f=>/\.(wav|aiff?|flac)$/i.test(f));if(l.length&&spawnSync('ffmpeg',['-version']).status!==0){console.error('ffmpeg is needed to convert masters/. Install it, or put finished files in sfx/ yourself.');process.exit(1)}
  for(const f of l){const n=f.split(/[\\/]/).pop();if(!known(n)){odd.push(n);continue}const loop=/_(loop|wind_ambience)$/.test(base(n))||!!cuts[n.replace(/\.[^.]+$/,'').toLowerCase()],to=join(sfx,n.replace(/\.[^.]+$/,'').toLowerCase()+(loop?'.flac':'.mp3')),from=join(masters,f);if(existsSync(to)&&statSync(to).mtimeMs>=statSync(from).mtimeMs)continue;
    const r=spawnSync('ffmpeg',['-y','-v','error','-i',from,'-ar','48000',...(loop?['-sample_fmt','s16','-c:a','flac','-compression_level','8']:['-c:a','libmp3lame','-q:a','0']),to]);if(r.status!==0)console.error(`Could not convert ${n}: ${r.stderr}`);else made++}}
const files=readdirSync(sfx).filter(f=>KINDS.test(f)).sort();for(const f of files)if(!known(f))odd.push(f);
writeFileSync(out,JSON.stringify({files:files.filter(known),mix,cuts},null,1).replace(/\[[\d\s,]+\]/g,m=>m.replace(/\s+/g,''))+'\n');
const done=new Set(files.filter(known).map(f=>base(f)));console.log(`${made} converted. ${files.length} files in sfx/, covering ${[...names].filter(n=>done.has(n)||done.has(n+'_loop')||(n=='all_runover_scream'&&files.includes('wilhelm.mp3'))).length} of ${names.size} sounds.`);
if(odd.length)console.log('Not in the asset list, so the game will not use them:\n  '+[...new Set(odd)].join('\n  '));
