(function(){
  var en=(document.documentElement.lang||'es').slice(0,2)==='en';
  var T=en?{ph:'Search for a service, a topic or a keyword',none:'No results for',close:'Close',lbl:'Search the site',hint:'Try: landing page, SEO, social media'}
          :{ph:'Busca un servicio, un tema o una palabra clave',none:'No hay resultados para',close:'Cerrar',lbl:'Buscar en el sitio',hint:'Prueba: landing page, SEO, redes sociales'};
  var data=null,box,inp,list,last=null;
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  function load(){if(data)return Promise.resolve(data);return fetch(en?'/js/buscar-en.json':'/js/buscar-es.json').then(function(r){return r.json()}).then(function(d){data=d.map(function(x){x.n=norm(x.t+' '+x.d+' '+x.k);x.nt=norm(x.t);return x});return data})}
  function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
  function build(){
    box=el('div','ybs');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',T.lbl);box.hidden=true;
    var pan=el('div','ybs-p');var row=el('div','ybs-r');
    inp=el('input');inp.type='text';inp.setAttribute('enterkeyhint','search');inp.placeholder=T.ph;inp.setAttribute('aria-label',T.lbl);inp.autocomplete='off';
    var x=el('button','ybs-x','✕');x.type='button';x.setAttribute('aria-label',T.close);x.onclick=close;
    row.appendChild(inp);row.appendChild(x);list=el('div','ybs-l');list.setAttribute('aria-live','polite');
    pan.appendChild(row);pan.appendChild(list);box.appendChild(pan);document.body.appendChild(box);
    box.addEventListener('click',function(e){if(e.target===box)close()});
    inp.addEventListener('input',run);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)close()});
  }
  function run(){var q=norm(inp.value.trim());list.textContent='';
    if(!q){list.appendChild(el('p','ybs-h',T.hint));return}
    var w=q.split(/\s+/);
    var res=data.map(function(x){var s=0;for(var i=0;i<w.length;i++){if(x.n.indexOf(w[i])<0)return null;if(x.nt.indexOf(w[i])>=0)s+=3;else s+=1}return {x:x,s:s}}).filter(Boolean).sort(function(a,b){return b.s-a.s}).slice(0,8);
    if(!res.length){list.appendChild(el('p','ybs-h',T.none+' “'+inp.value.trim()+'”'));return}
    res.forEach(function(r){var a=el('a','ybs-i');a.href=r.x.u;a.appendChild(el('b',null,r.x.t));if(r.x.d)a.appendChild(el('span',null,r.x.d));list.appendChild(a)})}
  function open(){last=document.activeElement;if(!box)build();box.hidden=false;document.body.style.overflow='hidden';inp.value='';load().then(run).catch(function(){list.textContent=''});setTimeout(function(){inp.focus()},30)}
  function close(){box.hidden=true;document.body.style.overflow='';if(last&&last.focus)last.focus()}
  document.addEventListener('click',function(e){var b=e.target.closest('[data-yb-search]');if(b){e.preventDefault();open()}});
})();
(function(){var hd=document.querySelector('header');if(!hd)return;var on=false;function f(){var s=window.scrollY>60;if(s!==on){on=s;hd.classList.toggle('yb-small',s)}}window.addEventListener('scroll',f,{passive:true});f()})();
