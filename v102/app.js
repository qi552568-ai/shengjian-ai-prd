(() => {
  const data = window.PRD;
  const content = document.getElementById('content');
  const dialog = document.getElementById('imageDialog');
  const dialogImage = document.getElementById('dialogImage');

  document.getElementById('summaryCards').innerHTML = data.summaryCards.map(item => `
    <div class="metric"><b>${item.label}</b><strong>${item.value}</strong><span>${item.desc}</span></div>`).join('');

  const overviewHtml = data.overview.map(section => `<div id="${section.id}" class="anchor-offset">${section.html}</div>`).join('');
  const architectureHtml = data.architecture.map(section => `<div id="${section.id}" class="anchor-offset">${section.html}</div>`).join('');

  const screensHtml = `<section class="intro anchor-offset" id="screens">
    <h2>全量界面总览</h2>
    <p>下列 27 个界面状态与原型一一对应。点击任一界面可跳转到对应功能章节；点击图片可放大查看细节。</p>
    <div class="screens-grid">${data.screens.map(s => `
      <a href="#${s.target}" title="${s.name}">
        <img loading="lazy" width="1170" height="2532" src="assets/pages/${s.file}" alt="${s.name}">
        <span><b>${s.id}</b> ${s.name}</span>
      </a>`).join('')}</div>
  </section>`;

  const featureHtml = data.features.map(feature => {
    const gallery = feature.images.map((image, index) => `
      <figure>
        <img class="primary" loading="lazy" width="1170" height="2532" src="${image.src}" alt="${feature.title} ${index + 1}" onclick="openImage('${image.src}','${feature.title}')">
        <figcaption><b>${image.caption}</b></figcaption>
      </figure>`).join('');
    const steps = (feature.steps || []).map(step => `<li>${step}</li>`).join('');
    const rules = feature.rules.map(rule => `<li>${rule}</li>`).join('');
    const accept = feature.accept.map(rule => `<li>${rule}</li>`).join('');
    const states = feature.states && feature.states.length ? `
      <h4>状态与反馈</h4>
      <div class="table-wrap"><table class="compact"><thead><tr><th>状态 / 触发</th><th>界面表现</th><th>可执行操作</th></tr></thead><tbody>
      ${feature.states.map(row => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join('')}
      </tbody></table></div>` : '';
    return `<article class="feature" id="${feature.id}">
      <div class="feature-head"><span class="code">${feature.code}</span><h3>${feature.title}</h3><span class="priority ${feature.priority.toLowerCase()}">${feature.priority}</span></div>
      <div class="pair">
        <div class="visual"><div class="state-gallery">${gallery}</div></div>
        <div class="desc">
          <h4>功能说明</h4><p>${feature.summary}</p>
          ${steps ? `<h4>交互流程</h4><ol class="steps">${steps}</ol>` : ''}
          <h4>关键规则</h4><ol class="requirements">${rules}</ol>
          <div class="check"><b>验收条件</b><ul class="quick-list">${accept}</ul></div>
          ${feature.gap ? `<div class="gap"><b>边界 / 待确认</b>${feature.gap}</div>` : ''}
        </div>
      </div>
      ${states}
    </article>`;
  }).join('');

  const appendixHtml = data.appendices.map(section => `<div id="${section.id}" class="anchor-offset">${section.html}</div>`).join('');

  content.innerHTML = `${overviewHtml}${architectureHtml}${screensHtml}
    <section class="version" id="v102"><details open>
      <summary><span class="version-title"><span>1.0.2</span>Blue Theme 视觉改版与全量交互规范</span><span class="version-objective">验证用户能否在统一、可预测的界面中完成录音 / 导入 → AI 处理 → 查看与编辑 → 导出 / 删除的完整闭环。</span></summary>
      <div class="version-content">
        <div class="intro version-intro"><div class="note"><b>本版导航：</b>Home / Mine 两个底部 Tab；全局 Add note 入口；录音、音频、视频三种输入；设置、语言、协议、反馈与应用信息。<br>不包含账号体系、云同步、团队协作与在线支付。</div></div>
        ${featureHtml}
      </div>
    </details></section>
    ${appendixHtml}`;

  const navGroups = [
    {label:'文档',items:[{id:'summary',title:'执行摘要'},...data.overview.map(s=>({id:s.id,title:s.title})),...data.architecture.map(s=>({id:s.id,title:s.title})),{id:'screens',title:'全量界面总览'}]},
    {label:'1.0.2 功能',items:data.features.map(f=>({id:f.id,title:f.title}))},
    {label:'附录',items:data.appendices.map(s=>({id:s.id,title:s.title}))}
  ];
  document.getElementById('sideNav').innerHTML = navGroups.map(group => `<div class="nav-label">${group.label}</div>${group.items.map(item=>`<a href="#${item.id}" data-target="${item.id}">${item.title}</a>`).join('')}`).join('');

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
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
    if (!visible.length) return;
    const id = visible[0].target.id;
    links.forEach(link => link.classList.toggle('active', link.dataset.target === id));
  }, {rootMargin:'-12% 0px -72% 0px',threshold:[0,1]});
  sections.forEach(section => observer.observe(section));
// 支持通过 ?section=xxx 直接分享到某一章节
  const deepSection = new URLSearchParams(location.search).get('section');
  if (deepSection) {
    const target = document.getElementById(deepSection);
    if (target) setTimeout(() => target.scrollIntoView({block:'start'}), 60);
  }
})();
