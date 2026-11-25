(() => {
  const data = window.PRD;
  const content = document.getElementById('content');
  const dialog = document.getElementById('imageDialog');
  const dialogImage = document.getElementById('dialogImage');

  document.getElementById('summaryCards').innerHTML = data.summaryCards.map(item => `
    <div class="metric"><b>${item.label}</b><strong>${item.value}</strong><span>${item.desc}</span></div>`).join('');

  const overviewHtml = data.overview.map(section => `<div id="${section.id}" class="anchor-offset">${section.html}</div>`).join('');
  const architectureHtml = data.architecture.map(section => `<div id="${section.id}" class="anchor-offset">${section.html}</div>`).join('');

  const featureHtml = data.features.map(feature => {
    const gallery = feature.images.map((image, index) => `
      <figure>
        <img class="primary" loading="lazy" width="1080" height="2340" src="${image.src}" alt="${feature.title} ${index + 1}" onclick="openImage('${image.src}','${feature.title}')">
        <figcaption><b>${image.caption}</b></figcaption>
      </figure>`).join('');
    const rules = feature.rules.map(rule => `<li>${rule}</li>`).join('');
    const accept = feature.accept.map(rule => `<li>${rule}</li>`).join('');
    return `<article class="feature" id="${feature.id}">
      <div class="feature-head"><span class="code">${feature.code}</span><h3>${feature.title}</h3><span class="priority ${feature.priority.toLowerCase()}">${feature.priority}</span></div>
      <div class="pair">
        <div class="visual"><div class="state-gallery">${gallery}</div></div>
        <div class="desc"><h4>功能说明</h4><p>${feature.summary}</p><h4>需求与交互</h4><ol class="requirements">${rules}</ol><div class="check"><b>验收条件</b><ul class="quick-list">${accept}</ul></div>${feature.gap ? `<div class="gap"><b>待确认 / 边界</b>${feature.gap}</div>` : ''}</div>
      </div>
    </article>`;
  }).join('');

  const appendixHtml = data.appendices.map(section => `<div id="${section.id}" class="anchor-offset">${section.html}</div>`).join('');
  content.innerHTML = `${overviewHtml}${architectureHtml}
    <section class="version" id="v101"><details open>
      <summary><span class="version-title"><span>1.0.1</span>完整产品闭环与体验优化</span><span class="version-objective">验证用户能否从录音或媒体文件完成一次有价值、可编辑、可恢复的笔记创作。</span></summary>
      <div class="version-content">
        <div class="intro version-intro"><div class="note"><b>本版导航：</b>首页 / 笔记<br>支持本地录音、音频/视频导入、体验模式与真实 AI 接口；不包含账号、云同步和团队协作。</div></div>
        ${featureHtml}
      </div>
    </details></section>
    ${appendixHtml}`;
  const navGroups = [
    {label:'文档',items:[{id:'summary',title:'执行摘要'},...data.overview.map(s=>({id:s.id,title:s.title})),...data.architecture.map(s=>({id:s.id,title:s.title}))]},
    {label:'1.0.1 功能',items:data.features.map(f=>({id:f.id,title:f.title}))},
    {label:'附录',items:data.appendices.map(s=>({id:s.id,title:s.title}))}
  ];
  document.getElementById('sideNav').innerHTML = navGroups.map(group => `<div class="nav-label">${group.label}</div>${group.items.map(item => `<a href="#${item.id}" data-target="${item.id}">${item.title}</a>`).join('')}`).join('');

  window.openImage = (src, alt) => {
    dialogImage.src = src;
    dialogImage.alt = alt;
    dialog.showModal();
  };

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  const links = [...document.querySelectorAll('#sideNav a')];
  const sections = links.map(link => document.getElementById(link.dataset.target)).filter(Boolean);
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (!visible.length) return;
    const id = visible[0].target.id;
    links.forEach(link => link.classList.toggle('active', link.dataset.target === id));
  }, {rootMargin:'-15% 0px -70% 0px',threshold:[0,1]});
  sections.forEach(section => observer.observe(section));
})();
