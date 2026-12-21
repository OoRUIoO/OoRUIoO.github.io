const $=s=>document.querySelector(s)
const tabs=[...document.querySelectorAll('.tabs button')],panels=[...document.querySelectorAll('.panel')],areas=[...document.querySelectorAll('textarea')],outputs=[...document.querySelectorAll('output')],limit=$('input')
let labels
function translate(i){
labels=[
['RUI 的小工具箱','字数统计','JSON 格式化','URL 编解码','字数上限','字（含空格和换行）','不含空白','格式化','压缩','编码','解码','输入内容仅在当前页面处理，刷新后请自行重新输入。','格式有误，原文已保留','已完成','小工具箱 ↓'],
['RUI の道具箱','文字数','JSON 整形','URL 変換','上限','文字（空白・改行を含む）','空白なし','整形','圧縮','エンコード','デコード','入力内容はこのページ内だけで処理します。','形式エラー。入力は変更していません。','完了','道具箱 ↓'],
['RUI’s Toolbox','Character count','JSON','URL codec','Limit','characters incl. spaces and line breaks','Without whitespace','Format','Minify','Encode','Decode','All processing happens in this tab.','Invalid input. Original kept.','Done','Toolbox ↓']][i]

areas.forEach((a,j)=>a.setAttribute("aria-label",labels[j+1]));tabs.forEach((b,j)=>b.textContent=labels[j+1]);$('label span').textContent=labels[4]
document.querySelectorAll('.panel button').forEach((b,j)=>b.textContent=labels[j+7])
$('#privacy').textContent=labels[11];outputs[1].textContent=outputs[2].textContent='';count()
}
function count(){let v=areas[0].value,n=Array.from(v).length,m=limit.valueAsNumber
outputs[0].textContent=n+(m>0?' / '+m:'')+' '+labels[5]+' · '+labels[6]+' '+Array.from(v.replace(/\s/g,'')).length
outputs[0].style.color=m>0&&n>m?'#ff9786':'inherit'}
areas[0].oninput=limit.oninput=count
tabs.forEach((b,j)=>b.onclick=()=>panels.forEach((p,k)=>{p.hidden=k!==j;tabs[k].setAttribute('aria-pressed',j===k)}))
tabs[0].click()


function convert(v,j){
if(j<2){JSON.parse(v);let depth=0,out='',quoted=false,esc=false,prev=''
const line=()=>j?'':'\n'+'  '.repeat(depth)
for(const c of v){
if(quoted){out+=c;if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"'){quoted=false;prev=c}continue}
if(/\s/.test(c))continue
if(']}'.includes(c)){depth--;if(!'[{'.includes(prev))out+=line()}
else if('[{'.includes(prev))out+=line()
out+=c;if(c==='"')quoted=true
if('[{'.includes(c))depth++
if(c===',')out+=line()
if(c===':'&&!j)out+=' '
prev=c}return out}
return j===2?encodeURIComponent(v):decodeURIComponent(v)}
document.querySelectorAll('.panel button').forEach((b,j)=>{let k=j<2?1:2,a=areas[k],o=outputs[k];a.oninput=()=>o.textContent=''
b.onclick=()=>{try{a.value=convert(a.value,j);o.textContent=labels[13]}catch{o.textContent=labels[12]}}})
