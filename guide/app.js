"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const menu=window.PRODUCT_DATA;
const groupLabel={
 connect:["Connector","The connector","You ask someone who might find you a table.","你先想到能帮忙留桌的人。"],
 plan:["Planner","The briefcase","You turn a noisy chat into a headcount and a budget.","你先把群聊变成人数和预算。"],
 warm:["Icebreaker","The icebreaker","You give the quiet ones an easy way back in.","你先让群里没说话的人开口。"],
 try:["Explorer","The camper","You try one spot and keep a backup plan.","你愿意先去看看，到了再想下一步。"],
 fix:["Fixer","The noodle vendor","You start by looking for the cause.","你想先找出问题出在哪儿。"],
 observe:["Observer","The well-informed friend","You compare the dark section with the ones that work.","你先比较亮灯和不亮灯的地方。"],
 coordinate:["Coordinator","The event host","You divide up the jobs so the stall keeps running.","你让人分头帮忙，摊子还能继续开。"],
 boundary:["Boundary keeper","The quiet master","You set the suspect lights aside and keep the rest running.","你先把有问题的灯串收起来。"]
};
const dishes={
 dinner:{hours:["18:00","18:30"],banner:[["六点半开饭，","Dinner at 6:30."],["六点还没订桌。","Still no booking."]],scene:"Dinner plans",title:"Dinner is at 6:30. At six the group chat is still debating where to go. What do you do first?",choices:["Call an owner I know and ask for a table.","Count heads and check distance and budget.","Send a location and a joke to draw people out.","Walk to a familiar spot and switch if it’s full."]},
 lights:{hours:["19:00","19:30"],banner:[["夜摊摆好了，","Stall ready."],["两盏灯却没亮。","Two lights out."]],scene:"Night market",title:"The stalls are ready but two lights are out. What’s your first move?",choices:["Check the plugs and lines one section at a time.","Compare the dark stretch with a working one.","Put one person on the stall and another on borrowing a lamp. I’ll arrange it.","Set the faulty string aside and use only the safe lights."]}
};
let sceneKey=loc.searchParams.get("scene")==="lights"?"lights":"dinner";
let plate="ABCD".includes(loc.searchParams.get("dish"))&&loc.searchParams.get("dish")?.length===1?loc.searchParams.get("dish"):"A";
let reversed=loc.searchParams.get("order")==="reverse";
let namesakes=loc.searchParams.get("pair")==="names";
function groupText(style){return t(menu.roles[style].group,groupLabel[style][0])}
function noteChoice(){
 const q=menu[sceneKey],choice=q.choices.find(x=>x.letter===plate),style=choice.style;
 const role=menu.roles[style],name=t(role.name,groupLabel[style][1]);
 for(const b of $("dish-options").children)toggle(b,b.dataset.letter===plate);
 msg("table-no",q.id.toUpperCase()+" / "+plate);
 msg("bill-id",t("图鉴编号 ","CARD ")+role.id);
 msg("role-title",name);
 msg("why-this",t(groupLabel[style][3],groupLabel[style][2]));
 msg("stamp",groupText(style));
 $("dish-art").alt=name+" · "+role.id;
 $("dish-art").src="../portraits/v2/"+role.id+".jpg";
 $("guest-card").href="../r/v2/"+role.id+"/";
 msg("draw-note",t("选 "+plate+" 给“"+role.group+"”记一票。只答这题时，会从该组 "+role.count+" 人中随机抽一位。这里用 "+role.id+" 举例。",plate+" adds one "+groupText(style)+" vote. Stop here and the draw comes from "+role.count+" characters in that group. Card "+role.id+" is an example."));
}
function setMenu(){
 const q=menu[sceneKey],d=dishes[sceneKey];
 toggle($("lights"),sceneKey==="lights");toggle($("dinner"),sceneKey==="dinner");
 msg("clock",d.hours[0]);msg("time-end",d.hours[1]);
 msg("moment",pair(d.banner[0]));msg("dilemma",pair(d.banner[1]));
 msg("sample-title",sceneKey==="dinner"?t("群里刚问去哪儿。你先做什么？","Where to eat? The group chat waits for you."):t("灯串有两盏没亮。你会怎么做？","The string has two dark bulbs. What do you do?"));
 const options=$("dish-options");options.replaceChildren();
 const lines=[t(q.title,d.title)];
 q.choices.forEach(({letter,label},i)=>{
   const b=add(options,"button","");b.dataset.letter=letter;
   add(b,"span",letter,"badge");add(b,"span",t(label,d.choices[i]));add(b,"span","↗","arrow").setAttribute("aria-hidden","true");
   b.onclick=()=>{
     plate=letter;loc.searchParams.set("dish",plate);sync();noteChoice();
     if(matchMedia("(max-width: 850px)").matches&&$("draw-note").getBoundingClientRect().bottom>innerHeight){
       $("dish-options").lastElementChild.scrollIntoView({block:"start"});
     }
   };
   lines.push(letter+". "+t(label,d.choices[i]));
 });
 msg("copy-note",t(q.scene+" · 只复制题面和四个选项",d.scene+" · prompt and choices only"));
 $("ask-scene").dataset.prompt=sceneKey;
 $("copy-scene").onclick=()=>take(lines.join("\n"));
 noteChoice();
}
function changeScene(key){
 sceneKey=key;plate="A";loc.searchParams.set("scene",key);loc.searchParams.delete("dish");sync();setMenu();
 $(key).focus({preventScroll:true});
}
function tally(){
 const votes=[["dinner",0,t("饭局 · 问熟悉的店主","Dinner · call a regular spot")],["reunion",1,t("班群 · 发两个时间","Chat · offer two dates")]];
 if(reversed)votes.reverse();
 const lines=$("vote-lines"),score=reversed?menu.swapped:menu.next;
 const commands=[];
 lines.replaceChildren();
 votes.forEach(([key,i,brief],order)=>{
   const q=menu[key],v=q.choices[i],row=add(lines,"div","","vote");
   const item=add(row,"div","");
   add(item,"span","0"+(order+1)+" / "+q.id+":"+v.letter,"serial");
   add(item,"b",brief);add(row,"span",groupText(v.style)+" +"+score.counts[v.style]);
   commands.push(q.id+":"+v.letter);
 });
 msg("winning-style",groupText(score.style)+" · "+score.candidates+t(" 人"," cards"));
 msg("last-vote",t("1 比 1，最后一票投给了"+(reversed?"牵线搭桥。":"理清流程。"),"Tied 1–1. "+(reversed?"The call":"The two dates")+" came last."));
 const cmd="node tools/round.mjs score "+commands.join(" ");
 msg("vote-command",cmd);
 $("take-votes").onclick=()=>take(cmd);
}
function seating(){
 const urls=namesakes?menu.names:menu.links;
 const names=namesakes?[t("县城陆国富","Lu Guofu"),t("县城陆国富","Lu Guofu")]:[t("县城人脉哥","The connector"),t("县城公文包","The briefcase")];
 const list=$("seat-list");list.replaceChildren();
 const pairID=new URL(urls.result,"https://example.invalid/").searchParams;
 for(const [index,key] of ["host","guest"].entries()){
   const id=pairID.get(index===0?"a":"b");
   const card=add(list,"a","","seat");
   card.href="../"+urls[key];
   const photo=add(card,"img","");photo.src="../portraits/v2/"+id+".jpg";photo.width=864;photo.height=1152;photo.alt=names[index];
   add(card,"span",(index===0?t("发起方","Host"):t("应邀方","Guest"))+" · "+id,"serial");
   add(card,"b",names[index]+" ↗");
 }
 msg("seat-caption",namesakes?t("同名，两个人","Same name, two cards"):t("饭局搭子","Dinner companions"));
 msg("seat-story",namesakes?t("0005 是理发店老板，2978 听过一个工作的许诺。点开各自的卡，看看同一个名字背后的两个故事。","0005 runs a barbershop. 2978 heard a promise of a job. Open their cards to see two stories behind one name."):t("一个人找店，另一个人把事情安排妥当。看完双人卡，再打开旧版的“饭局报到处”，读读这对搭档当年的故事。","One finds a place, the other sorts out the details. Visit their v1 pair card to read the original dinner story in Chinese."));
 msg("invite-story",t("用 "+pairID.get("a")+" 的身份邀请。朋友只看到发起方，答完才揭晓另一张。每个人都能用这条链接。","Try an invitation from "+pairID.get("a")+". Each friend can use the same link and will see their partner card only after answering."));
 $("demo-invite").href="../"+urls.invitation;
 $("demo-pair").href="../"+urls.result;
 $("demo-old").hidden=!urls.archive;
 if(urls.archive)$("demo-old").href="../"+urls.archive;
}
function product(){
 $("dinner").onclick=()=>changeScene("dinner");$("lights").onclick=()=>changeScene("lights");
 $("swap").onclick=()=>{reversed=!reversed;loc.searchParams.set("order",reversed?"reverse":"dinner");sync();tally()};
 $("change-seats").onclick=()=>{namesakes=!namesakes;loc.searchParams.set("pair",namesakes?"names":"dinner");sync();seating()};
 setMenu();tally();seating();
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
