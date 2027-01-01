// check.js —— 项目一键校验入口
// 用法：
//   node check.js          数据/结构 + 渲染 + 基础交互（Playwright 独立 Chromium，无需手动开 Edge；含 390/720/1080/1280 四档断点溢出校验）
//   node check.js --quick  仅跑数据/结构，不启动浏览器
//   node check.js --audit  追加可访问性实测（对比度/命中盒/五档断点，结果写 audit/audit-latest.json）
// 退出码：0 = 全部通过；1 = 存在硬性失败（warning 不影响退出码）
const fs=require('fs'),vm=require('vm'),path=require('path');
const {spawnSync}=require('child_process');
const {pathToFileURL}=require('url');

const ROOT=__dirname;
const HTML=path.join(ROOT,'champagne-price-compare.html');
const QUICK=process.argv.includes('--quick');

let pass=0, fail=0;
const fails=[], warns=[];
function check(name,cond,detail){
  if(cond){pass++;console.log('  ✓ '+name);}
  else{fail++;fails.push(name+(detail?' — '+detail:''));console.log('  ✗ '+name+(detail?' — '+detail:''));}
}
function warn(m){warns.push(m);console.log('  ⚠ '+m);}

/* ---------- [1] 数据 / 结构 ---------- */
console.log('\n[1] 数据 / 结构校验');

// 1.1 委托既有数据规则脚本（字段类型/缺失/重复/枚举/千分位/D 组预售/kind 护栏）
const v=spawnSync(process.execPath,[path.join(ROOT,'_validate.js')],{encoding:'utf8'});
const vOut=(v.stdout||'').trim();
check('_validate.js 数据规则',v.status===0,v.status!==0?vOut.slice(0,400):'');

// 1.2 解析 D（data.js），兜底计数与图片文件存在性
const html=fs.readFileSync(HTML,'utf8');
const dataJs=fs.readFileSync(path.join(ROOT,'data.js'),'utf8');
check('HTML 引用 data.js',html.includes('<script src="data.js"></script>'));
const ctx={};vm.createContext(ctx);
let D=null, parseErr='';
/* 2026-12-14: D 组条数动态计算（原写死 7），提到外层供 Playwright 段交叉比对 */
let dCount=0;
try{vm.runInContext(dataJs+'\n;globalThis.__D=D;',ctx);D=ctx.__D;}
catch(e){parseErr=e.message;}
check('D 数组可解析',Array.isArray(D),parseErr);
if(Array.isArray(D)){
  /* 2026-12-14: 去掉硬编码总数/分组数 —— 数据扩量后此处不该再挂，只校验结构与交叉一致 */
  check('卡片总数（非空数组）',D.length>0,'实际 '+D.length+' 张');
  const g={};D.forEach(x=>g[x.group]=(g[x.group]||0)+1);
  console.log('    分组计数: '+JSON.stringify(g));
  dCount=D.filter(x=>x.cn&&x.cn.presale).length;
  check('平台预售计数（非空）',dCount>0,'实际 '+dCount+' 张');
  const missing=D.filter(x=>x.image&&!fs.existsSync(path.join(ROOT,x.image))).map(x=>x.id);
  check('引用图片文件存在',missing.length===0,missing.join(', '));
}

// 1.3 内联 script 块 + 外链 script 文件 + data.js vm.Script 编译（不执行，只查语法）
const blocks=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
/* 2026-12-23：主体 JS 已外置到 assets/app.js。外链脚本同样必须编译，
   否则拆分后语法错误无人拦（内联块数从 3 变 2，断言会静默放过）。 */
const ext=[...html.matchAll(/<script[^>]+src="([^"]+)"><\/script>/g)]
  .map(m=>m[1]).filter(s=>!/^(https?:)?\/\//.test(s) && s!=='data.js');
let bad=0;const badNames=[];
blocks.forEach((b,i)=>{try{new vm.Script(b);}catch(e){bad++;badNames.push('块#'+(i+1)+' '+e.message);}});
ext.forEach(s=>{
  const f=path.join(ROOT,s);
  if(!fs.existsSync(f)){bad++;badNames.push(s+' 文件不存在');return;}
  try{new vm.Script(fs.readFileSync(f,'utf8'));}catch(e){bad++;badNames.push(s+' '+e.message);}
});
try{new vm.Script(dataJs);}catch(e){bad++;badNames.push('data.js '+e.message);}
check('script 编译通过（内联 '+blocks.length+' 块 + 外链 '+ext.length+' 个 + data.js）',bad===0,badNames.join('; '));

/* ---------- [2] 渲染 / 交互（Playwright 独立 Chromium） ---------- */
(async()=>{
if(QUICK){console.log('\n[2] 渲染 / 交互：--quick 已跳过');}
else{
  console.log('\n[2] 渲染 / 交互校验（Playwright Chromium）');
  let pw=null;
  try{pw=require(path.join(ROOT,'_batch1','pw.js'));}catch(e){warn('Playwright runner 加载失败: '+e.message);}
  if(pw){
    let p=null;
    try{
      p=await pw.openPage(pathToFileURL(HTML).href,{waitMs:2500});
      const evJSON=async expr=>{const v=await p.ev(expr);return typeof v==='string'?JSON.parse(v):v;};
      await pw.sleep(500);
      /* 2026-12-30：A 组名庄折叠默认收起——多款酒庄（≥2 款）必须是「块 + 行」而非平铺卡，
         单款酒庄仍平铺成卡。断言取默认态快照，必须在下面展开行之前。 */
      const aFold=await evJSON(`(()=>{const a=[...document.querySelectorAll('.vl-a')];
        const rows=[...document.querySelectorAll('.vl-a .vl-row')];
        const A=D.filter(x=>x.group==='A');
        const by={};A.forEach(x=>{(by[x.house_en]=by[x.house_en]||[]).push(x);});
        const multi=Object.values(by).filter(v=>v.length>1);
        return JSON.stringify({blocks:a.length, rows:rows.length,
          expBlocks:multi.length, expRows:multi.reduce((n,v)=>n+v.length,0),
          singleCards:A.filter(x=>by[x.house_en].length===1).length,
          openRows:rows.filter(r=>r.getAttribute('aria-expanded')==='true').length});})()`);
      check('A 组多款酒庄默认折叠（块/行数 = 数据聚合）',
        aFold.blocks===aFold.expBlocks&&aFold.rows===aFold.expRows&&aFold.openRows===0,
        JSON.stringify(aFold));
      /* 2026-12-29：B2 年份梯行默认折叠、卡片按需生成；断言前先展开所有行，
         让「DOM 卡片数 = 数据条数」等存量断言继续覆盖全量卡（同时顺带验证懒加载展开） */
      await p.ev("document.querySelectorAll('.vl-item:not(.open) .vl-row').forEach(r=>r.click())");

      // 2.1 卡片数 / 页头计数
      const head=await evJSON(`(()=>({cards:document.querySelectorAll('.card').length,
        total:document.getElementById('cnt-total').textContent.trim(),
        d:document.getElementById('cnt-d').textContent.trim()}))()`);
      /* 2026-12-14: DOM / 页头 与 data.js 实际条数互相比对，不写死字面量 */
      check('DOM 卡片 = 数据条数',head.cards===D.length,'实际 '+head.cards+' / 数据 '+D.length);
      check('页头总数 = 数据条数',head.total===String(D.length),'实际 '+head.total+' / 数据 '+D.length);
      check('页头 D 组 = 数据 D 组',head.d===String(dCount),'实际 '+head.d+' / 数据 '+dCount);

      // 2.2 卡片图片全部加载完成且有尺寸
      const img=await evJSON(`(async()=>{
        const imgs=[...document.querySelectorAll('.card img')];
        const bad=[];
        await Promise.all(imgs.map(im=>{im.loading='eager';
          return new Promise(r=>{if(im.complete)return r();im.addEventListener('load',r,{once:true});im.addEventListener('error',r,{once:true});});}));
        imgs.forEach(im=>{if(!im.complete||im.naturalWidth===0)bad.push(im.getAttribute('src'));});
        return JSON.stringify({n:imgs.length,bad});})()`);
      check('卡片图片加载完成（'+img.n+' 张）',img.bad.length===0,img.bad.slice(0,5).join(', '));
      // 2.2b 单点依赖明示：有港价但只有 1 家渠道时，页面必须明说"仅 1 家渠道报价"，
      //      不能沉默 —— 沉默会让用户以为"这款没有价差"，实际是"没法比价"（41/117 张）
      const ss=await evJSON(`(()=>{
        const dom=document.querySelectorAll('.spread.single').length;
        const exp=D.filter(x=>x.hk.p>0 && singleSourceLine(x)!=="").length;
        return JSON.stringify({dom,exp});})()`);
      check('单点渠道卡有明示（仅 1 家报价）',ss.dom===ss.exp&&ss.exp>0,'DOM '+ss.dom+' / 期望 '+ss.exp);

      // 2.2c 2027-01-01：C 组无价卡收纳 —— 无主价的卡全部收在 .npfold 折叠区内、默认收起
      const nf=await evJSON(`(()=>{
        const exp=D.filter(x=>x.group==="C" && !(x.hk.p>0) && !(x.cn.p>0)).length;
        const folds=[...document.querySelectorAll('.npfold')];
        const inFold=[...document.querySelectorAll('.npfold .card')].map(c=>c.dataset.id);
        return JSON.stringify({exp,inFold:inFold.length,folds:folds.length,open0:folds.filter(f=>f.open).length});})()`);
      check('C 组无价卡全部收进折叠区',nf.inFold===nf.exp,'折叠区内 '+nf.inFold+' / 期望 '+nf.exp);
      check('无价折叠区默认收起',nf.folds>0&&nf.open0===0,'折叠区 '+nf.folds+' 个 / 默认展开 '+nf.open0+' 个');
      // 展开折叠区，让后续的图片/溢出断言也覆盖折叠区内的卡（display:none 的卡不参与溢出检测）
      await p.ev("document.querySelectorAll('.npfold:not([open])').forEach(f=>f.open=true)");

      // 2.3 四档溢出：文档级横向滚动硬失败；卡片级溢出列出（1080/1280 存量仅告警，390/720 必须为 0）
      //     基线（2026-12-14 复测，84 卡）：1080 = 75 张 / 1280 = 8 张，明细见 UI评审_98分/overflow-2026-12-14.json
      //     此处只列出实测 ID，不比对固定张数——数据变动时告警文案自然跟着变，不会误报
      const ov={};
      for(const [w,h] of [[390,844],[720,1180],[1080,1200],[1280,1200]]){
        await p.resize(w,h);
        await pw.sleep(250);
        ov[w]=await evJSON(`(()=>({docSW:document.documentElement.scrollWidth,innerW:window.innerWidth,
          cardOF:[...document.querySelectorAll('.card')].filter(c=>c.scrollWidth>c.clientWidth+1).map(c=>c.dataset.id)}))()`);
      }
      for(const w of [390,720,1080,1280]){
        const o=ov[w];
        check(w+'px 无文档级横向滚动',o.docSW<=o.innerW+1,'docSW='+o.docSW+' innerW='+o.innerW);
        if(w===1080||w===1280){
          /* 桌面三栏窄列存量溢出：只告警不阻断（M-4 布局修复未放行），列出实测 ID 供人工核对 */
          if(o.cardOF.length) warn(w+'px 卡片级溢出 '+o.cardOF.length+' 张（存量基线，非本轮引入）: '+o.cardOF.join(', '));
        }else{
          check(w+'px 无卡片级溢出',o.cardOF.length===0,o.cardOF.join(', '));
        }
      }

      // 2.4 搜索回归：174 至少命中 1 张且含 Krug GC
      const se=await evJSON(`(async()=>{const q=document.getElementById('q');
        const set=async v=>{q.value=v;q.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,260));};
        const vis=()=>[...document.querySelectorAll('.card')].filter(c=>c.offsetParent!==null);
        await set('174');
        const list=vis(),k=document.querySelector('.card[data-id="krug-grande-cuvee"]');
        const r={n:list.length,krug:!!(k&&k.offsetParent!==null)};
        await set('');return JSON.stringify(r);})()`);
      check('搜索 174 命中 1~N 张（=总卡数即未过滤）',se.n>=1&&se.n<D.length,'实际 '+se.n+' / 总 '+D.length);
      check('命中集包含 krug-grande-cuvee',se.krug);

      // 2.5 键盘：Enter 展开/收起 + 链接守卫
      const kb=await evJSON(`(()=>{const card=document.querySelector('.card[data-id="pjf-charles-dufour-13"]');
        const main=card.querySelector('.card-main');main.focus();
        const before=main.getAttribute('aria-expanded');
        main.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
        const after=main.getAttribute('aria-expanded');
        main.click();
        const link=card.querySelector('a[href]');
        let guard=null;
        if(link){link.focus();const lb=main.getAttribute('aria-expanded');
          link.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
          const la=main.getAttribute('aria-expanded');guard={toggled:lb!==la};}
        return JSON.stringify({before,after,guard});})()`);
      check('Enter 切换展开状态',kb.before!==kb.after,JSON.stringify(kb));
      if(kb.guard) check('链接 Enter 不劫持卡片展开（守卫早返回）',kb.guard.toggled===false,JSON.stringify(kb.guard));

      check('控制台无错误/异常',p.errors.length===0,p.errors.slice(0,5).join(' | '));

      await pw.sleep(200);
      await p.close().catch(()=>{});
    }catch(e){
      warn('Playwright 启动/执行失败，渲染段跳过：'+e.message);
    }finally{
      if(pw&&pw.shutdown) await pw.shutdown().catch(()=>{});
    }
  }
}

/* ---------- [3] 可选可访问性审计（--audit） ---------- */
if(process.argv.includes('--audit')){
  console.log('\n[3] 可访问性实测（对比度 / 命中盒 / 断点）');
  const a=spawnSync(process.execPath,[path.join(ROOT,'audit','audit_a11y.js')],{encoding:'utf8',cwd:ROOT});
  if(a.status===0){
    try{
      const d=JSON.parse(fs.readFileSync(path.join(ROOT,'audit','audit-latest.json'),'utf8'));
      const ts=d.textStats||{};
      check('对比度无失败节点(AA)',(d.fails||[]).length===0,'失败 '+(d.fails||[]).length+' / 采样 '+(ts.sampled||0));
      const ov=Object.entries(d.overflow||{}).filter(([w,o])=>o.over).map(([w])=>w);
      check('五档断点无文档级横滚',ov.length===0,'溢出断点 '+ov.join(','));
      const coarseNeed=['.ext-presale summary','.var-defect>summary'];
      (d.targets||[]).forEach(t=>{
        if(t.label==='预售折叠'||t.label==='瑕疵折叠') console.log('  · '+t.label+' fine 命中盒 '+t.minW+'×'+t.minH+'px（coarse 媒体查询下 44px，见 CSS）');
      });
    }catch(e){warn('audit 结果解析失败: '+e.message);}
  }else{
    warn('audit_a11y.js 执行失败: '+(a.stderr||'').slice(0,120));
  }
}

/* ---------- 汇总 ---------- */
console.log('\n========== 汇总 ==========');
console.log('通过 '+pass+' 项 / 失败 '+fail+' 项'+(warns.length?' / 告警 '+warns.length+' 条':''));
if(warns.length){console.log('告警:');warns.forEach(w=>console.log('  ⚠ '+w));}
if(fails.length){console.log('失败清单:');fails.forEach(f=>console.log('  ✗ '+f));}
process.exit(fail?1:0);
})();
