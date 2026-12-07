(function common(){
const $=id=>document.getElementById(id);
const app=$("app");
const names=["Immune Defense","Bio Escape","Immune Battle","Defense × Battle"];
const paths=["01_Immune_Defense.html","02_Bio_Escape.html","03_Immune_Battle.html","04_Defense_Battle.html"];
const art=(key,alt="")=>`<img src="${window.ART[key]||window.ART.enemy}" alt="${alt}">`;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const meter=(n,max)=>`<div class="meter"><i style="width:${clamp(n/max*100,0,100)}%"></i></div>`;
const cards={
phago:{name:"Fresszelle",cost:3,art:"phago",desc:"Nimmt freie Bakterien auf. Markierte Erreger werden schneller abgebaut."},
helper:{name:"T-Helferzelle",cost:2,art:"helper",desc:"Unterstützt die Aktivierung spezifischer Abwehrzellen."},
plasmaA:{name:"Plasmazelle A",cost:4,art:"plasma",desc:"Bildet Antikörper gegen Antigen ▲ A. Benötigt T-Helfer-Unterstützung."},
plasmaB:{name:"Plasmazelle B",cost:4,art:"plasma",desc:"Bildet Antikörper gegen Antigen ● B. Benötigt T-Helfer-Unterstützung."},
killer:{name:"T-Killerzellen",cost:4,art:"killer",desc:"Erkennen und beseitigen infizierte Körperzellen, nicht freie Erreger."},
memory:{name:"Gedächtniszelle",cost:2,art:"memory",desc:"Speichert einen bereits erkannten Antigentyp für schnellere spätere Abwehr."},
antibodyA:{name:"Antikörper A",cost:1,art:"antibody",desc:"Bindet an ▲ A. Neutralisiert freie Viren oder markiert Bakterien."},
antibodyB:{name:"Antikörper B",cost:1,art:"antibody",desc:"Bindet an ● B. Neutralisiert freie Viren oder markiert Bakterien."},
barrier:{name:"Schutzbarriere",cost:1,art:"skin",desc:"Schleim und intakte Haut verringern das Eindringen weiterer Erreger."},
inflame:{name:"Entzündung",cost:2,art:"inflame",desc:"Botenstoffe erleichtern den Übertritt von Fresszellen ins Gewebe."},
};
const card=(k,i,onclick,selected=false,disabled=false,extra="")=>{const c=cards[k];return `<button class="gamecard ${selected?"selected":""}" ${disabled?"disabled":""} onclick="${onclick}" aria-label="${c.name}, Kosten ${c.cost}">${art(c.art,c.name)}<span class="cost">${c.cost}</span><strong>${c.name}</strong><small>${c.desc}</small>${extra}</button>`};
const intro=(mode,subtitle,rules,start)=>{app.innerHTML=`<div class="hero"><div class="eyebrow">IMMUNE LAB · Mission ${mode+1} · Version 2</div><h1>${names[mode]}</h1><p>${subtitle}</p></div><div class="panel"><h2>Deine Mission</h2>${rules}<div class="row"><label for="difficulty">Schwierigkeit</label><select id="difficulty"><option value="0">Einfach</option><option value="1" selected>Normal</option><option value="2">Experte</option></select><button class="primary" id="start">Mission starten</button></div><p class="lesson">Vereinfachtes biologisches Modell: Energie, Zeit, Schadenspunkte und Zellpositionen sind Spielgrößen, keine realen Messwerte.</p></div>`;$("start").onclick=()=>start(+$("difficulty").value)};
const finish=(title,body,restart)=>{app.innerHTML=`<div class="hero"><div class="eyebrow">Einsatzbericht</div><h1>${title}</h1></div><div class="panel">${body}<div class="row"><button id="restart" class="primary">Erneut spielen</button><a class="btn" href="index.html">Spielmenü</a></div></div>`;$("restart").onclick=restart};
window.Lab={$,app,art,shuffle,clamp,meter,cards,card,intro,finish,names,paths};
})();