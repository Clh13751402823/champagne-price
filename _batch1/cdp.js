// 可复用 CDP helper：真实导航 + Cloudflare 等待 + eval + 关闭
const http=require("http");
function cdp(path){return new Promise((res,rej)=>{http.get({host:"127.0.0.1",port:9222,path},r=>{let d="";r.on("data",c=>d+=c);r.on("end",()=>{try{res(JSON.parse(d));}catch(e){rej(new Error("bad json: "+d.slice(0,80)));}});}).on("error",rej);});}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

// 打开一个 page，返回 {page(ws), tid, ev, nav, close}
async function openPage(url,{waitMs=3000}={}){
  const ver=await cdp("/json/version");
  const ws=new WebSocket(ver.webSocketDebuggerUrl);
  await new Promise(r=>ws.addEventListener("open",r));
  let n=0; const nid=()=>++n;
  const bt=await wsSend(ws,{id:nid(),method:"Target.createTarget",params:{url}});
  const tid=bt.targetId;
  await sleep(300);
  const tabs=await cdp("/json/list");
  const t=tabs.find(x=>x.id===tid);
  const page=new WebSocket(t.webSocketDebuggerUrl);
  await new Promise(r=>page.addEventListener("open",r));
  await wsSend(page,{id:nid(),method:"Runtime.enable"});
  await wsSend(page,{id:nid(),method:"Page.enable"});
  const ev=async expr=>{
    const r=await wsSend(page,{id:nid(),method:"Runtime.evaluate",params:{expression:expr,returnByValue:true,awaitPromise:true}});
    if(r.exceptionDetails) throw new Error("eval: "+JSON.stringify(r.exceptionDetails.exception&&r.exceptionDetails.exception.description||r.exceptionDetails.text));
    return r.result&&r.result.value;
  };
  const nav=async u=>{await wsSend(page,{id:nid(),method:"Page.navigate",params:{url:u}});};
  const close=async()=>{await cdp("/json/close/"+tid).catch(()=>{}); try{page.close();}catch(e){} };
  if(waitMs) await sleep(waitMs);
  return {page,tid,ev,nav,close,ws};
}
function wsSend(ws,msg){return new Promise((res,rej)=>{const id=msg.id;const h=e=>{const m=JSON.parse(e.data);if(m.id===id){ws.removeEventListener("message",h);m.error?rej(new Error(JSON.stringify(m.error))):res(m.result);}};ws.addEventListener("message",h);ws.send(JSON.stringify(msg));});}

// Cloudflare 等待：轮询直到页面出现真实内容（非 challenge），最多 waitSec
async function waitCloudflare(page,{waitSec=20,pollMs=1500,testExpr="document.body&&document.body.innerText.length>200"}={}){
  const deadline=Date.now()+waitSec*1000;
  while(Date.now()<deadline){
    try{
      const r=await wsSend(page,{id:Math.floor(Math.random()*1e6),method:"Runtime.evaluate",params:{expression:testExpr,returnByValue:true}});
      if(r.result&&r.result.value) return true;
    }catch(e){}
    await sleep(pollMs);
  }
  return false;
}
module.exports={cdp,openPage,waitCloudflare,wsSend,sleep};
