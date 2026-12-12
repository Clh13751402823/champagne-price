// diff_snapshot.js —— 每日快照增量对比（只读，不回写 HTML）
// 用法：
//   node diff_snapshot.js <旧快照.json> <新快照.json> [--date YYYY-MM-DD] [--out-dir _batch1]
// 输入可为数组，或 { items: [...] }；条目需含 id 与 cn/hk/mo 报价对象。
// 输出：diff_<date>.json + diff_<date>.md；分类：新增 / 消失 / 价格改动 / 渠道变化 / 链接变化 / 日期变化。
const fs=require('fs'),path=require('path');

function parseArgs(argv){
  const a={old:null,neo:null,date:null,outDir:__dirname};
  const rest=[];
  for(let i=2;i<argv.length;i++){
    if(argv[i]==='--date'){a.date=argv[++i];}
    else if(argv[i]==='--out-dir'){a.outDir=argv[++i];}
    else rest.push(argv[i]);
  }
  [a.old,a.neo]=rest;
  return a;
}

function load(file){
  const j=JSON.parse(fs.readFileSync(file,'utf8'));
  const arr=Array.isArray(j)?j:(j.items||[]);
  const map={};
  arr.forEach(it=>{ if(it&&it.id) map[it.id]=it; });
  return map;
}

const REGIONS=['cn','hk','mo'];
function regionQuote(r){
  r=r||{};
  return {p:typeof r.p==='number'?r.p:0, ch:r.ch||'', url:r.url||'', date:r.date||''};
}

function diffCard(oldItem,newItem){
  const changes={regions:{}};
  let touched=false;
  REGIONS.forEach(reg=>{
    const o=regionQuote(oldItem&&oldItem[reg]), n=regionQuote(newItem&&newItem[reg]);
    const r={};
    if(o.p!==n.p){r.price={old:o.p,neo:n.p,dir:n.p>o.p?'up':(n.p<o.p?'down':'same')};}
    if(o.ch!==n.ch){r.channel={old:o.ch,neo:n.ch};}
    if(o.url!==n.url){r.url={old:o.url,neo:n.url};}
    if(o.date!==n.date){r.date={old:o.date,neo:n.date};}
    if(Object.keys(r).length){changes.regions[reg]=r;touched=true;}
  });
  return touched?changes:null;
}

const a=parseArgs(process.argv);
if(!a.old||!a.neo){console.error('用法: node diff_snapshot.js <旧快照> <新快照> [--date YYYY-MM-DD]');process.exit(1);}

const oldM=load(a.old), newM=load(a.neo);
const oldIds=new Set(Object.keys(oldM)), newIds=new Set(Object.keys(newM));
const added=[...newIds].filter(id=>!oldIds.has(id));
const removed=[...oldIds].filter(id=>!newIds.has(id));
const common=[...newIds].filter(id=>oldIds.has(id));

const priceChanged=[], channelChanged=[], urlChanged=[], dateChanged=[], changed=[];
common.forEach(id=>{
  const c=diffCard(oldM[id],newM[id]);
  if(!c)return;
  changed.push({id,title:(newM[id]&&newM[id].title)||'',changes:c});
  REGIONS.forEach(reg=>{
    const r=c.regions[reg]; if(!r)return;
    if(r.price)priceChanged.push({id,title:newM[id].title,reg,...r.price});
    if(r.channel)channelChanged.push({id,title:newM[id].title,reg,...r.channel});
    if(r.url)urlChanged.push({id,title:newM[id].title,reg,...r.url});
    if(r.date)dateChanged.push({id,title:newM[id].title,reg,...r.date});
  });
});

const date=a.date||(newM[common[0]]&&newM[common[0]].hk.date)||'diff';
const summary={
  date, oldFile:path.basename(a.old), newFile:path.basename(a.neo),
  oldCount:oldIds.size, newCount:newIds.size,
  added:added.length, removed:removed.length,
  priceChanged:priceChanged.length, channelChanged:channelChanged.length,
  urlChanged:urlChanged.length, dateChanged:dateChanged.length
};

const report={summary,added,removed,priceChanged,channelChanged,urlChanged,dateChanged,changed};
const jsonPath=path.join(a.outDir,'diff_'+date+'.json');
fs.writeFileSync(jsonPath,JSON.stringify(report,null,1));

// Markdown
const L=[];
L.push('# 快照增量对比 '+date);
L.push('');
L.push('- 旧快照：`'+summary.oldFile+'`（'+summary.oldCount+' 条）');
L.push('- 新快照：`'+summary.newFile+'`（'+summary.newCount+' 条）');
L.push('- 本报告由 `diff_snapshot.js` 只读生成，**未回写 HTML**。');
L.push('');
L.push('## 概览');
L.push('');
L.push('| 类别 | 条数 |');
L.push('|---|---|');
L.push('| 新增卡片 | '+summary.added+' |');
L.push('| 消失卡片 | '+summary.removed+' |');
L.push('| 价格改动 | '+summary.priceChanged+' |');
L.push('| 渠道变化 | '+summary.channelChanged+' |');
L.push('| 链接变化 | '+summary.urlChanged+' |');
L.push('| 日期变化 | '+summary.dateChanged+' |');
L.push('');
function block(title,rows,cols){
  L.push('## '+title);L.push('');
  if(!rows.length){L.push('（无）');L.push('');return;}
  L.push('| 卡片 | 地区 | 旧 | 新 |');
  L.push('|---|---|---|---|');
  rows.forEach(r=>{L.push('| '+r.id+'（'+(r.title||'')+'） | '+r.reg+' | '+cols(r.old)+' | '+cols(r.neo)+' |');});
  L.push('');
}
const fmt=v=>(v===0||v==='')?'—':String(v);
block('价格改动',priceChanged,fmt);
block('渠道变化',channelChanged,fmt);
block('链接变化',urlChanged,fmt);
block('日期变化',dateChanged,fmt);
if(added.length){L.push('## 新增卡片');L.push('');added.forEach(id=>L.push('- '+id+'（'+(newM[id].title||'')+'）'));L.push('');}
if(removed.length){L.push('## 消失卡片');L.push('');removed.forEach(id=>L.push('- '+id+'（'+(oldM[id].title||'')+'）'));L.push('');}

const mdPath=path.join(a.outDir,'diff_'+date+'.md');
fs.writeFileSync(mdPath,L.join('\n'));

console.log(JSON.stringify(summary,null,1));
console.log('JSON: '+jsonPath);
console.log('Markdown: '+mdPath);
process.exit(0);
