// Labels every topic link in a reading list with how hard its steps are and how much is at stake,
// and lets the reader narrow the list (#35). Runs in the browser like learningPaths.ts; the levels
// are baked in from scripts/topics.json. The choice lives only in memory: nothing is stored.
import topics from "../../scripts/topics.json"

const levels = Object.fromEntries(
  topics.sections.flatMap((s) =>
    s.topics.map((t) => [`${s.id}/${t}`, (topics.levels as Record<string, number[]>)[t]]),
  ),
)

export const topicLevelsScript = `(function(){
var L=${JSON.stringify(levels)};
var T={en:{n:["Difficulty","Importance"],v:[["Easy","Medium","Hard"],["Useful","Important","Critical"]],all:"All",why:"What do these mean?",to:"/about/index#how-topics-are-rated",none:"No topic here matches both."},
fa:{n:["سختی","اهمیت"],v:[["آسان","متوسط","سخت"],["مفید","مهم","حیاتی"]],all:"همه",why:"این برچسب‌ها یعنی چه؟",to:"/about/index.fa#موضوعها-چطور-سطحبندی-میشوند",none:"موضوعی با هر دو شرط اینجا نیست."}};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function badges(lv,t){var box=el("span","lvl");lv.forEach(function(n,k){
  var b=el("span","lvl-"+(k?"i":"d")+" lvl-"+n,t.v[k][n-1]);b.title=t.n[k]+": "+t.v[k][n-1];box.appendChild(b)});return box}
function render(){
  document.querySelectorAll(".lvl,.lvl-filter,.lvl-none").forEach(function(e){e.remove()});
  var slug=document.body.dataset.slug||"";var fa=/\\.fa$/.test(slug);var t=T[fa?"fa":"en"];slug=slug.replace(/\\.fa$/,"");
  var title=document.querySelector(".center h1.article-title");
  if(L[slug]&&title){var head=badges(L[slug],t);head.classList.add("lvl-head");title.insertAdjacentElement("afterend",head);return}
  if(slug==="index")return;
  var art=document.querySelector(".center article");if(!art)return;
  var rows=[];art.querySelectorAll("li").forEach(function(li){
    var a=li.querySelector("a.internal");if(!a)return;
    var lv=L[(a.getAttribute("data-slug")||"").replace(/\\.fa$/,"")];if(!lv)return;
    a.insertAdjacentElement("afterend",badges(lv,t));
    // Keep a path's step numbers when earlier steps are filtered out.
    if(li.parentElement.tagName==="OL")li.value=Array.prototype.indexOf.call(li.parentElement.children,li)+1;
    rows.push({li:li,lv:lv})});
  if(rows.length<2)return;
  var pick=[0,0];var bar=el("div","lvl-filter");var none=el("p","lvl-none",t.none);none.style.display="none";
  function apply(){
    var shown=0;rows.forEach(function(r){var ok=pick.every(function(p,k){return !p||r.lv[k]===p});r.li.style.display=ok?"":"none";if(ok)shown++});
    art.querySelectorAll("ul,ol").forEach(function(list){
      var items=Array.prototype.slice.call(list.children);
      var empty=items.every(function(li){return li.style.display==="none"});list.style.display=empty?"none":"";
      var h=list.previousElementSibling;if(h&&h.tagName==="H2")h.style.display=empty?"none":""});
    none.style.display=shown?"none":""}
  t.n.forEach(function(name,k){
    var g=el("div","lvl-group");g.setAttribute("role","group");g.setAttribute("aria-label",name);g.appendChild(el("span","lvl-name",name));
    [t.all].concat(t.v[k]).forEach(function(label,n){
      var b=el("button",null,label);b.type="button";b.setAttribute("aria-pressed",String(n===0));
      b.addEventListener("click",function(){pick[k]=n;g.querySelectorAll("button").forEach(function(o){o.setAttribute("aria-pressed",String(o===b))});apply()});
      g.appendChild(b)});
    bar.appendChild(g)});
  var why=el("a","internal lvl-why",t.why);why.href=t.to;bar.appendChild(why);
  var at=rows[0].li.parentElement;if(at.previousElementSibling&&at.previousElementSibling.tagName==="H2")at=at.previousElementSibling;
  at.parentElement.insertBefore(bar,at);bar.insertAdjacentElement("afterend",none)}
render();document.addEventListener("nav",render)})()`
