import{p as s,e as t,s as c,c as i,i as $}from"./content-Bd6GXqb9.js";const p="./",d=e=>e?`${p}${String(e).replace(/^\//,"")}`:"",l=e=>String(e+1).padStart(2,"0");document.title=`${s.name} · 作品集（简明版）`;document.getElementById("title").textContent=s.title||`${s.name} · 作品集`;document.getElementById("subtitle").textContent=s.subtitle||"";document.getElementById("lead").textContent=s.intro||"";document.getElementById("contact").innerHTML=[`<span>${t(s.name)}</span>`,...(s.links||[]).map(e=>`<a href="${t(c(e.url))}" target="_blank" rel="noopener">${t(e.label)}</a>`)].join("");document.getElementById("toc").innerHTML=i.map((e,a)=>`<li><a href="#${t(e.id)}"><b>${l(a)}</b>${t(e.name)}</a></li>`).join("");const g=(e=[])=>e.length?`<div class="facts">${e.map(a=>`<div class="fact"><strong>${t(a.value)}</strong><span>${t(a.label)}</span></div>`).join("")}</div>`:"",u=e=>{const a=$(e);if(!a.length)return"";const n=e.alt||e.title;return`<div class="shots${a.length===1?" single":""}">${a.map((o,r)=>`
    <figure><img src="${t(d(o))}" alt="${t(n)}" loading="lazy" />${a.length>1?`<figcaption>第 ${r+1} / ${a.length} 张 · ${t(n)}</figcaption>`:`<figcaption>${t(n)}</figcaption>`}</figure>`).join("")}</div>`},m=(e=[])=>e.length?`<ol class="chapters">${e.map((a,n)=>`
      <li data-n="${l(n)}"><h4>${t(a.title)}</h4><p>${t(a.text)}</p></li>`).join("")}</ol>`:"";document.getElementById("content").innerHTML=i.map((e,a)=>`
  <section class="module" id="${t(e.id)}">
    <div class="module-head"><span class="module-no">${l(a)}</span><h2>${t(e.name)}</h2></div>
    ${e.intro?`<p class="module-intro">${t(e.intro)}</p>`:""}
    ${e.items.map((n,o)=>`
      <article class="item">
        <div class="item-head">
          <span class="item-no">${l(o)}</span>
          <h3>${t(n.title)}${n.result?`<span class="result">${t(n.result)}</span>`:""}</h3>
          ${n.kicker?`<span class="kicker">${t(n.kicker)}</span>`:""}
        </div>
        <p class="summary">${t(n.summary)}</p>
        ${g(n.metrics)}
        ${u(n)}
        ${m(n.chapters)}
        ${n.reflection?`<p class="note">复盘：${t(n.reflection)}</p>`:""}
        ${n.sourceNote?`<p class="note">${t(n.sourceNote)}</p>`:""}
        ${n.url&&c(n.url)?`<div class="item-foot"><a href="${t(c(n.url))}" target="_blank" rel="noopener">查看原文 / 作品 ↗</a></div>`:""}
      </article>`).join("")}
  </section>`).join("");document.getElementById("footnote").textContent=`${s.name} · ${s.title||"作品集"} · ${new Date().getFullYear()}`;
