const picker=document.querySelector('select')
let preferred=new URLSearchParams(location.search).get('lang')
try{preferred ||= localStorage.getItem('rui.language')}catch{}
picker.value=['zh','ja','en'].includes(preferred)?preferred:'zh'
function update(){
 const lang=picker.value
 document.documentElement.lang=lang
 document.querySelectorAll('[data-ja]').forEach(el=>{
 el.dataset.zh??=el.textContent
 el.textContent=el.dataset[lang]
 })
 document.querySelectorAll('a[href*=".html"]').forEach(a=>a.search='?lang='+lang)
 document.title=(document.querySelector('.inner h1 span')||document.querySelector('nav a')).textContent+' · RUI’s World'
 if(typeof translate==='function')translate(picker.selectedIndex)
}
picker.onchange=()=>{update();try{localStorage.setItem('rui.language',picker.value)}catch{}}
update()
