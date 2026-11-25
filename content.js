window.PRD = {
  summaryCards: [
    {label:'核心目标',value:'一次完整闭环',desc:'从录音/文件到可编辑结构化笔记'},
    {label:'关键差异',value:'发言人可命名',desc:'识别多人并统一更新同一发言人'},
    {label:'数据策略',value:'本地优先',desc:'源文件、笔记索引和 Markdown 默认保存在本机'},
    {label:'AI 接口',value:'可配置',desc:'支持体验模式与用户配置的兼容接口'},
    {label:'发布范围',value:'1.0.1',desc:'启动页、首页、笔记、录音、处理、设置与反馈'},
    {label:'输入限制',value:'25 MB',desc:'单文件上限；超限可转体验模式继续'}
  ],
  overview: [
    {id:'goals',title:'背景、目标与成功指标',html:`
      <div class="section-card">
        <h2>背景、目标与成功指标</h2>
        <p>会议、访谈、课堂与灵感表达通常以语音存在，但用户真正需要的是可搜索、可编辑、可复用的结论和行动项。人工整理耗时，直接保留录音又难以检索。声笺 AI 通过录音、文件导入、AI 转写与结构化总结形成完整工作流。</p>
        <h4>产品目标</h4>
        <div class="table-wrap"><table><thead><tr><th>目标 ID</th><th>目标</th><th>成功指标</th><th>目标值</th><th>测量方式</th></tr></thead><tbody>
          <tr><td>GOAL-001</td><td>降低单次语音整理成本</td><td>开始生成到笔记可查看的完成率</td><td>≥ 85%</td><td>埋点 / 测试任务</td></tr>
          <tr><td>GOAL-002</td><td>提高转写可用性</td><td>含两位以上说话人的转写识别成功</td><td>≥ 90%</td><td>测试集 + 用户反馈</td></tr>
          <tr><td>GOAL-003</td><td>验证首次使用闭环</td><td>首会话创建首篇笔记比例</td><td>≥ 60%</td><td>EVT-001 / EVT-004</td></tr>
          <tr><td>GOAL-004</td><td>控制处理失败影响</td><td>失败后 24 小时内重试或返回成功率</td><td>≥ 70%</td><td>EVT-009</td></tr>
          <tr><td>GOAL-005</td><td>保证本地数据可控</td><td>删除笔记后对应本地文件删除成功率</td><td>100%</td><td>功能测试</td></tr>
        </tbody></table></div>
        <h4>非目标</h4><ul class="quick-list"><li>1.0.1 不包含账号体系、云同步、多人协作、团队权限和在线支付。</li><li>不承诺所有视频编码均可直接处理；不支持的媒体需用户先转换。</li><li>不将 AI 结果定义为事实来源；重要内容必须人工核验。</li></ul>
      </div>`},
    {id:'users',title:'用户、场景与范围',html:`
      <div class="section-card"><h2>用户、场景与范围</h2>
        <div class="table-wrap"><table><thead><tr><th>角色</th><th>主要任务</th><th>痛点</th><th>限制</th></tr></thead><tbody>
          <tr><td>知识工作者</td><td>整理会议、访谈与电话沟通</td><td>信息散、行动项遗漏</td><td>文件建议 ≤ 25 MB / 30 分钟</td></tr>
          <tr><td>学生与研究者</td><td>将课程、访谈转成结构化笔记</td><td>回听成本高、无法快速检索</td><td>本地存储容量</td></tr>
          <tr><td>创作者</td><td>记录灵感并形成大纲</td><td>输入快、整理慢</td><td>依赖 AI 接口可用性</td></tr>
          <tr><td>首次体验用户</td><td>不配置 API 也可体验完整流程</td><td>配置门槛高</td><td>体验模式生成示例内容</td></tr>
        </tbody></table></div>
        <h4>核心场景</h4><ol class="quick-list"><li>用户直接录音，结束后获得结构化笔记和带时间戳的原始转写。</li><li>用户上传音频或视频，AI 提取语音并生成摘要、关键要点和行动清单。</li><li>用户在笔记 Tab 搜索、筛选、排序并进入详情编辑。</li><li>用户在原始转写中识别两位以上发言人，并编辑发言人名称。</li><li>用户导出 PDF / Word、复制 Markdown 或删除笔记及源文件。</li></ol>
        <h4>范围与优先级</h4><div class="table-wrap"><table><thead><tr><th>范围项</th><th>优先级</th><th>说明</th></tr></thead><tbody>
          <tr><td>启动页、首页、笔记 Tab</td><td><span class="priority p0">P0</span></td><td>完整导航与首次进入</td></tr>
          <tr><td>录音、音频/视频导入</td><td><span class="priority p0">P0</span></td><td>核心输入路径</td></tr>
          <tr><td>AI 转写、摘要、要点、行动项</td><td><span class="priority p0">P0</span></td><td>核心价值</td></tr>
          <tr><td>发言人人声区分与名称编辑</td><td><span class="priority p0">P0</span></td><td>1.0.1 重点补齐</td></tr>
          <tr><td>搜索、来源筛选、时间排序</td><td><span class="priority p0">P0</span></td><td>笔记检索效率</td></tr>
          <tr><td>反馈、协议、隐私、应用信息</td><td><span class="priority p1">P1</span></td><td>发布必需</td></tr>
          <tr><td>云同步、团队协作、支付</td><td><span class="priority p2">P2</span></td><td>非本版范围</td></tr>
        </tbody></table></div>
      </div>`}
  ],
  features: [
    {id:'splash',code:'1.0.1 · SPL-01',title:'启动页',priority:'P0',
      images:[{src:'assets/pages/01_启动页.png',caption:'启动动画 · Logo 缩放与淡入'}],
      summary:'应用启动后使用品牌 Logo 动画建立产品识别，动画完成后自动进入首页；不提供设置、返回或其他前置操作。',
      rules:['启动动画时长 1500 ms，Logo 缩放路径为 0.72 → 1.08 → 1.00。','内容区在动画进度 28% 后开始淡入，并上浮 12 dp。','启动后 2200 ms 自动以 380 ms 淡入转场进入首页。','启动页不阻塞用户数据初始化；初始化失败时不得进入空白首页。'],
      accept:['冷启动时 Logo 动画完整播放且无闪烁。','2.2 秒左右自动进入首页，返回键不能回到启动页。','减少动态效果开启时，仍保留品牌页但缩短或关闭缩放动画。'],
      gap:'启动阶段的本地数据加载失败处理需与客户端确认；建议保留重试入口并记录失败原因。'},
    {id:'home',code:'1.0.1 · HOM-01',title:'首页与底部导航',priority:'P0',
      images:[{src:'assets/pages/02_首页_有笔记.png',caption:'首页 · 最近笔记'},{src:'assets/pages/03_首页_空状态.png',caption:'首页 · 空状态'}],
      summary:'首页提供最近笔记、搜索入口、设置入口和固定添加按钮；底部导航在首页与笔记之间切换。',
      rules:['有笔记时显示最近笔记和“查看全部”，无笔记时显示首次创建引导。','点击搜索框切换到笔记 Tab，并聚焦搜索输入。','点击设置进入設定页；点击笔记卡片进入详情。','底部“首页 / 笔记”切换必须保留各 Tab 的滚动、筛选和搜索状态。','“添加笔记”固定按钮始终打开底部添加笔记弹窗。'],
      accept:['任意状态下添加按钮均可在一次点击后打开输入方式选择。','切换 Tab 后返回首页，不重复播放启动动画。','空状态不显示“查看全部”。'],
      gap:'首页“最近笔记”最多展示数量为 4 条；如产品需展示更多，需确认排序和分页策略。'},
    {id:'add',code:'1.0.1 · ADD-01',title:'添加笔记与输入方式',priority:'P0',
      images:[{src:'assets/pages/04_添加笔记弹窗.png',caption:'添加笔记 · 录音 / 音频 / 视频'}],
      summary:'添加笔记弹窗统一承载录音、音频文件和视频文件三种输入方式，并说明支持的尺寸与格式限制。',
      rules:['点击“开始录音”进入录音页。','点击音频或视频文件打开对应系统文件选择器；选择成功后进入处理中页。','单文件上限 25 MB；超过上限且启用真实 AI 时进入文件过大确认。','点击遮罩、下滑或系统返回关闭弹层，不改变当前 Tab。','体验模式允许超限文件继续演示。'],
      accept:['三个入口分别进入正确流程，不能错误复用媒体类型。','取消文件选择后停留在原页面，不创建空笔记。','重复点击入口期间显示选取中状态并阻止重复触发。'],
      gap:'视频容器与编码支持范围依赖服务商；需在发布说明中明确推荐 mp4/H.264。'},
    {id:'library',code:'1.0.1 · LIB-01',title:'笔记列表与空状态',priority:'P0',
      images:[{src:'assets/pages/05_笔记列表.png',caption:'笔记列表 · 来源筛选'},{src:'assets/pages/06_笔记空状态.png',caption:'笔记空状态 · 直接创建'}],
      summary:'笔记 Tab 展示全部笔记并支持来源筛选。空状态只保留标题和“创建第一篇笔记”，按钮在当前 Tab 直接打开添加弹窗。',
      rules:['笔记卡片展示标题、创建时间、时长、来源与体验/就绪状态。','来源筛选为全部、录音、音频、视频；切换后立即刷新列表。','空状态不显示中间引导描述，点击“创建第一篇笔记”不得跳转首页。','笔记 Tab 设置入口进入設定页。','列表滚动、筛选和搜索状态在二级页面返回后保留。'],
      accept:['空状态点击创建后，背景仍为笔记 Tab，并立即出现添加笔记弹层。','无记录、搜索无结果、筛选无结果使用可区分文案。','列表按当前时间排序状态展示一致。'],
      gap:'空状态“创建第一篇笔记”在搜索无结果时是否仍创建新笔记需产品最终确认；当前按直接打开上传处理。'},
    {id:'search-sort',code:'1.0.1 · SRCH-01',title:'搜索、来源筛选与时间排序',priority:'P0',
      images:[{src:'assets/pages/07_排序方式弹窗.png',caption:'排序方式 · 最新 / 最早'},{src:'assets/pages/27_搜索无结果.png',caption:'搜索无结果状态'}],
      summary:'搜索框右侧由原筛选按钮改为排序按钮。排序仅按时间，包含最新优先与最早优先；搜索和来源筛选保持独立。',
      rules:['搜索实时匹配标题、摘要和来源文件名，忽略首尾空格与大小写。','排序按钮打开底部弹层，默认“最新优先”。','选择排序后立即重新排序并关闭弹层；遮罩关闭不改变选择。','搜索无结果时显示“没有找到匹配的笔记”，清空后恢复列表。','旧筛选入口不得继续占据排序按钮位置。'],
      accept:['最新优先按 createdAt 倒序，最早优先按 createdAt 正序。','排序状态与列表结果一致，并在当前会话内保留。','搜索、来源筛选和时间排序可以组合生效。'],
      gap:'多语言搜索是否支持拼音检索尚未确认；本版仅做普通文本包含匹配。'},
    {id:'detail',code:'1.0.1 · DET-01',title:'笔记详情 · 内容结构',priority:'P0',
      images:[{src:'assets/pages/08_笔记详情_内容.png',caption:'笔记内容 · 摘要、要点、行动项'}],
      summary:'详情页以“笔记内容 / 原始转写”双 Tab 展示。内容 Tab 包含摘要、关键要点、行动清单和 AI 风险提示，并支持后续编辑。',
      rules:['顶部显示返回、编辑和更多菜单。','核心结论、关键要点、行动清单均为可读结构，不得仅以图片呈现。','行动项和要点显示状态与数量；无内容时显示“暂无内容”。','AI 生成提示必须长期可见，提醒用户人工核验。','内容可纵向滚动；打开页面时默认停在该笔记顶部。'],
      accept:['任意笔记可在内容 Tab 与转写 Tab 间切换。','编辑返回后即时刷新当前详情。','删除与导出入口仅从更多菜单进入，避免误触。'],
      gap:'后续可增加要点勾选完成状态；1.0.1 仅展示“已整理 / 待处理”，不改变任务状态。'},
    {id:'transcript',code:'1.0.1 · TRN-01',title:'原始转写、人声识别与发言人命名',priority:'P0',
      images:[{src:'assets/pages/09_原始转写_有音频.png',caption:'原始转写 · 两位发言人与音频播放器'},{src:'assets/pages/10_原始转写_无音频.png',caption:'原始转写 · 音频不可用'},{src:'assets/pages/24_编辑发言人姓名.png',caption:'编辑发言人名称'}],
      summary:'原始转写按发言人分段展示，支持点击姓名编辑；音频存在时可播放与拖动，音频缺失时明确提示不可播放。',
      rules:['转写前显示发言时长、片段数和“已识别 X 位发言人，点击姓名可直接修改”。','同一 speakerId 的姓名统一更新到全部片段，不能只改当前一行。','姓名去首尾空格后不能为空，最长 20 字符。','音频可用时提供播放/暂停、前后 5 秒、进度拖动、倍速和全屏控制。','音频缺失或加载失败时显示“当前笔记没有可播放的原始音频”。'],
      accept:['两位以上发言人由 A/B/C 颜色和标签区分。','修改姓名保存后返回转写页立即生效，并在重新进入笔记后保持。','音频不可用时所有播放控件禁用或隐藏。'],
      gap:'自动说话人分离质量依赖转写服务；需明确“识别失败时退化为单发言人”的提示。'},
    {id:'edit',code:'1.0.1 · EDT-01',title:'编辑笔记',priority:'P0',
      images:[{src:'assets/pages/11_编辑笔记.png',caption:'编辑笔记 · 标题、摘要、要点、行动项与转写'}],
      summary:'用户可修改标题、摘要、关键要点、行动项和原始转写；保存后同步更新笔记索引与本地 Markdown 文件。',
      rules:['关键要点和行动清单按“每行一项”编辑与保存。','取消或返回时必须确认是否放弃未保存修改。','标题为空时阻止保存，并保留其他已输入字段。','保存失败时保留编辑内容并显示可重试错误。','保存成功后返回详情页并刷新页面数据。'],
      accept:['修改后重新进入详情仍能看到最新内容。','标题必填校验只在提交时触发。','取消不写入本地文件。'],
      gap:'自动保存本版不做；离开页面前必须使用显式提示防止误丢内容。'},
    {id:'recording',code:'1.0.1 · REC-01',title:'录音、权限与丢弃确认',priority:'P0',
      images:[{src:'assets/pages/12_录音中.png',caption:'录音中 · 计时与实时音量波形'},{src:'assets/pages/13_麦克风权限提示.png',caption:'麦克风权限被拒绝'},{src:'assets/pages/14_丢弃录音确认.png',caption:'返回时的丢弃录音确认'}],
      summary:'录音页在进入后自动请求权限并开始录音，实时显示计时和波形；关闭页面前必须处理未完成录音。',
      rules:['权限拒绝时显示原因说明和“开始录音”重试按钮。','录音少于 1 秒时提示录音过短，继续当前录音而不生成笔记。','关闭或系统返回时弹出“放弃这段录音？”确认。','有效录音结束后进入处理中，并携带文件路径与录音时长。'],
      accept:['权限允许后 1 秒内进入录音状态。','录音计时和波形持续更新，停止按钮只触发一次。','“继续录音”保持当前录音；选择“放弃”删除临时文件并返回。'],
      gap:'后台、来电、耳机切换与系统录音中断的产品提示需在真机回归时确认。'},
    {id:'processing',code:'1.0.1 · PRO-01',title:'AI 处理中与失败恢复',priority:'P0',
      images:[{src:'assets/pages/15_处理中.png',caption:'处理中 · 四步状态'},{src:'assets/pages/16_处理失败.png',caption:'处理失败 · 重试或返回首页'}],
      summary:'处理页串行执行读取媒体、转写语音、提炼洞察、保存笔记，并在成功后进入笔记详情。',
      rules:['已完成步骤显示勾选，当前步骤显示加载，未开始显示序号。','处理期间禁止返回，防止生成任务和页面状态脱节。','失败时显示具体错误、重试和返回首页。','重试从第一步开始，不复用已失败的中间结果。','成功后自动进入新建笔记详情，不需要用户再次确认。'],
      accept:['四步状态随处理进度更新。','重试不会生成重复笔记；同一任务需具备幂等处理。','处理失败后用户可回到来源页并重新选择输入。'],
      gap:'处理取消、后台运行和长任务进度百分比未定义；1.0.1 以分步状态而非百分比展示。'},
    {id:'large-file',code:'1.0.1 · FILE-01',title:'文件超过 25 MB',priority:'P1',
      images:[{src:'assets/pages/25_文件超过25MB.png',caption:'文件超限 · 取消或改用体验模式'}],
      summary:'真实 AI 模式下，超过 25 MB 的文件不直接上传，必须由用户明确选择取消或使用体验模式继续。',
      rules:['取消不导入文件，停留在来源页面。','使用体验模式继续时强制以体验模式处理该文件。','弹层关闭按取消处理。','小于等于 25 MB 时不显示该弹窗。'],
      accept:['文件大小判断发生在创建处理任务之前。','选择体验模式后不调用真实转写接口。','取消后再次选择文件可正常重试。'],
      gap:'服务商实际上限变化时需集中配置，不在多个界面硬编码。'},
    {id:'menu-delete',code:'1.0.1 · MNU-01',title:'导出、复制与删除确认',priority:'P0',
      images:[{src:'assets/pages/26_笔记更多菜单.png',caption:'更多菜单 · PDF / Word / Markdown / 删除'},{src:'assets/pages/23_删除笔记确认.png',caption:'删除笔记二次确认'}],
      summary:'笔记更多菜单提供 PDF、Word、Markdown 和删除；删除需二次确认并同步移除本地笔记、Markdown 与来源媒体。',
      rules:['PDF / Word 通过系统分享或保存面板导出。','复制 Markdown 成功后显示“已复制到剪贴板”。','删除确认需明确说明不可撤销及删除范围。','确认删除后返回列表并提示“笔记已删除”。','导出失败保留笔记并显示错误。'],
      accept:['取消删除不改变本地文件。','删除后列表、搜索结果和磁盘文件均不再包含该笔记。','导出或复制过程重复点击不会产生并发任务。'],
      gap:'是否允许删除源媒体但保留 Markdown 未定义；本版按全部删除。'},
    {id:'settings',code:'1.0.1 · SET-01',title:'設定、语言与设置入口',priority:'P1',
      images:[{src:'assets/pages/17_設定.png',caption:'設定 · 原有浅色风格与五个菜单项'},{src:'assets/pages/19_语言设置弹窗.png',caption:'语言设置 · 中文 / English / 跟随系统'}],
      summary:'设置页沿用产品原有浅色卡片样式，仅采用参考图的文案和排列格式：語言、意見反饋、服務條款、隱私權政策、應用資訊。',
      rules:['标题与菜单文案使用繁体中文：設定、語言、意見反饋、服務條款、隱私權政策、應用資訊。','应用信息显示版本 1.0.1，并保持右侧箭头。','点击语言打开底部弹层，选择后立即保存并刷新全站文案。','设置页必须保留原产品的浅色视觉、颜色与图标风格，不采用参考图的深色主题。'],
      accept:['五个菜单项顺序和文案正确，设置页整体仍为浅色。','语言选择可持久化，重新进入应用后生效。','返回后回到来源 Tab。'],
      gap:'若后续加入 AI 接口、API Key 或模型配置，需新增“AI 设置”菜单，不能挤占现有五项。'},
    {id:'feedback',code:'1.0.1 · FDB-01',title:'意见反馈',priority:'P1',
      images:[{src:'assets/pages/18_意见反馈.png',caption:'意见反馈 · 分类、正文、复制与发送'}],
      summary:'反馈页支持问题、产品建议、内容质量和其他分类，收集反馈正文并提供复制、发送邮件和仅复制操作。',
      rules:['正文为空时阻止复制或发送，并提示需要填写内容。','发送前复制格式化内容并唤起系统邮件应用。','邮件应用不可用时可仅复制并提示用户手动发送。','返回按钮回到設定页。'],
      accept:['空内容不会触发外部邮件。','复制内容包含分类、正文、应用版本和语言信息。','重复点击发送期间有忙碌状态。'],
      gap:'当前收件邮箱如果仍为示例地址，发布前必须替换为正式支持邮箱。'},
    {id:'legal',code:'1.0.1 · DOC-01',title:'协议、隐私与应用信息',priority:'P1',
      images:[{src:'assets/pages/20_服务条款弹窗.png',caption:'用户协议弹层'},{src:'assets/pages/21_隐私政策弹窗.png',caption:'隐私与数据弹层'},{src:'assets/pages/22_应用信息弹窗.png',caption:'关于 · 应用名称和版本'}],
      summary:'服务条款、隐私政策和应用信息采用弹层/对话框，提供可滚动正文与明确关闭操作。',
      rules:['隐私说明必须覆盖本地存储、AI 媒体发送、删除范围。','应用信息展示“声笺 AI 1.0.1”和产品简介。','点击取消、遮罩或系统返回关闭，不改变设置页。'],
      accept:['协议正文可滚动且不会截断关闭按钮。','遮罩关闭后仍停留在設定页。'],
      gap:'正式发布前需法务复核协议和隐私政策，并替换支持邮箱、公司主体与生效日期。'}
  ],
  appendices: [
    {id:'states',title:'页面状态矩阵',html:`
      <div class="appendix"><h2>页面状态矩阵</h2><div class="table-wrap"><table><thead><tr><th>页面 / 组件</th><th>首次使用</th><th>空</th><th>加载</th><th>成功</th><th>错误</th><th>无权限 / 不可用</th></tr></thead><tbody>
        <tr><th>首页</th><td>启动页结束后进入</td><td>显示空状态与添加入口</td><td>本地数据初始化</td><td>显示最近笔记</td><td>数据读取失败提示重试</td><td>不适用</td></tr>
        <tr><th>笔记列表</th><td>默认全部筛选</td><td>“还没有笔记”</td><td>切换筛选时即时刷新</td><td>显示当前排序结果</td><td>搜索无结果显示专用空态</td><td>不适用</td></tr>
        <tr><th>添加笔记</th><td>默认关闭</td><td>不适用</td><td>文件选择中禁用入口</td><td>进入录音或处理页</td><td>文件读取失败提示</td><td>超限文件显示确认</td></tr>
        <tr><th>录音页</th><td>自动请求权限</td><td>不适用</td><td>权限与录音启动中</td><td>计时和波形更新</td><td>录音启动失败</td><td>麦克风权限被拒绝</td></tr>
        <tr><th>原始转写</th><td>无音频或音频加载中</td><td>“暂无内容”</td><td>音频加载状态</td><td>分段转写可滚动</td><td>音频加载失败</td><td>音频不可用提示</td></tr>
        <tr><th>处理页</th><td>自动开始</td><td>不适用</td><td>四步进度</td><td>自动进入详情</td><td>失败 + 重试 / 返回</td><td>接口不可用</td></tr>
        <tr><th>设置</th><td>固定五项菜单</td><td>不适用</td><td>语言保存中</td><td>设置生效</td><td>保存失败提示</td><td>不适用</td></tr>
      </tbody></table></div></div>`},
    {id:'fields',title:'字段与校验',html:`
      <div class="appendix"><h2>字段与校验</h2><div class="table-wrap"><table><thead><tr><th>字段</th><th>类型</th><th>必填</th><th>校验规则</th><th>错误反馈</th><th>用途</th></tr></thead><tbody>
        <tr><td>笔记标题</td><td>文本</td><td>是</td><td>去除首尾空格后非空；最长 120 字符</td><td>标题不能为空</td><td>列表、详情、导出文件</td></tr>
        <tr><td>内容摘要</td><td>多行文本</td><td>否</td><td>保留换行</td><td>不适用</td><td>核心结论</td></tr>
        <tr><td>关键要点 / 行动项</td><td>多行文本</td><td>否</td><td>每行一项；空行忽略</td><td>不适用</td><td>结构化展示</td></tr>
        <tr><td>发言人名称</td><td>文本</td><td>是</td><td>去空格后非空；最长 20 字符</td><td>请输入发言人名称</td><td>统一更新同一 speakerId</td></tr>
        <tr><td>导入文件</td><td>音频 / 视频</td><td>是</td><td>单文件 ≤ 25 MB；格式由系统选择器与 AI 服务端支持范围决定</td><td>文件超过 25 MB</td><td>转写与来源保留</td></tr>
        <tr><td>反馈正文</td><td>多行文本</td><td>是</td><td>去空格后非空</td><td>请填写反馈内容</td><td>复制或唤起邮件</td></tr>
        <tr><td>语言</td><td>枚举</td><td>是</td><td>中文 / English / 跟随系统</td><td>保存失败提示</td><td>全站文案和 AI 输出语言</td></tr>
      </tbody></table></div></div>`},
    {id:'nfr',title:'非功能需求',html:`
      <div class="appendix"><h2>非功能需求</h2><div class="table-wrap"><table><thead><tr><th>需求 ID</th><th>类别</th><th>要求</th><th>验收方式</th></tr></thead><tbody>
        <tr><td>NFR-001</td><td>性能</td><td>首页与笔记列表首屏本地数据读取 ≤ 1 秒；筛选与排序反馈 ≤ 300 ms</td><td>真机性能测试</td></tr>
        <tr><td>NFR-002</td><td>可靠性</td><td>处理失败不生成半成品笔记；重试具备幂等性</td><td>故障注入测试</td></tr>
        <tr><td>NFR-003</td><td>隐私</td><td>体验模式不上传媒体；真实 AI 模式仅向用户配置接口发送所选媒体</td><td>网络抓包 + 隐私走查</td></tr>
        <tr><td>NFR-004</td><td>数据删除</td><td>删除笔记时同步删除本地索引、Markdown 和来源媒体</td><td>文件系统检查</td></tr>
        <tr><td>NFR-005</td><td>无障碍</td><td>主要按钮有可读标签；触摸目标 ≥ 44 × 44；支持系统字体缩放与减少动态效果</td><td>辅助功能检查</td></tr>
        <tr><td>NFR-006</td><td>兼容性</td><td>Android API 24+；iOS 工程需通过真机回归后才能声明支持</td><td>设备矩阵测试</td></tr>
        <tr><td>NFR-007</td><td>安全</td><td>API Key 使用安全存储；不得写入日志或 Markdown</td><td>安全审查</td></tr>
      </tbody></table></div></div>`},
    {id:'analytics',title:'数据分析建议',html:`
      <div class="appendix"><h2>数据分析建议</h2><p class="small">以下事件为产品验证建议，需在接入分析 SDK 后启用；不得记录原始音频、逐字稿全文或 API Key。</p><div class="table-wrap"><table><thead><tr><th>事件 ID</th><th>事件</th><th>触发时机</th><th>关键属性</th><th>回答的问题</th></tr></thead><tbody>
        <tr><td>EVT-001</td><td>app_open</td><td>启动页初始化完成</td><td>app_version, language, platform</td><td>启动与版本分布</td></tr>
        <tr><td>EVT-002</td><td>add_note_open</td><td>添加笔记弹窗展示</td><td>source_tab, has_notes</td><td>输入入口使用频率</td></tr>
        <tr><td>EVT-003</td><td>input_selected</td><td>选择录音、音频或视频</td><td>input_type</td><td>输入方式偏好</td></tr>
        <tr><td>EVT-004</td><td>note_created</td><td>笔记成功保存</td><td>duration_bucket, source_type, speaker_count, demo_mode</td><td>核心闭环完成率</td></tr>
        <tr><td>EVT-005</td><td>processing_failed</td><td>处理失败</td><td>step, error_code, source_type</td><td>失败步骤与恢复</td></tr>
        <tr><td>EVT-006</td><td>speaker_renamed</td><td>发言人名称保存</td><td>speaker_count</td><td>区分说话人功能使用</td></tr>
        <tr><td>EVT-007</td><td>sort_changed</td><td>排序方式保存</td><td>sort_order</td><td>时间排序使用情况</td></tr>
        <tr><td>EVT-008</td><td>note_exported</td><td>PDF / Word / Markdown 成功</td><td>format</td><td>导出价值验证</td></tr>
        <tr><td>EVT-009</td><td>note_deleted</td><td>删除成功</td><td>source_type</td><td>删除与本地数据治理</td></tr>
      </tbody></table></div></div>`},
    {id:'risks',title:'依赖、风险与待决策',html:`
      <div class="appendix"><h2>依赖、风险与待决策</h2><div class="table-wrap"><table><thead><tr><th>项目</th><th>类型</th><th>影响</th><th>建议负责人</th><th>状态</th></tr></thead><tbody>
        <tr><td>AI 转写/总结接口可用性与模型选择</td><td>依赖</td><td>直接影响笔记生成成功率</td><td>AI 研发</td><td>需联调</td></tr>
        <tr><td>说话人分离质量与结构化返回格式</td><td>依赖</td><td>影响发言人名称编辑和逐字稿可读性</td><td>AI 研发 / 产品</td><td>需验证</td></tr>
        <tr><td>25 MB 文件限制</td><td>待决策</td><td>影响长会议与视频导入</td><td>产品 / 后端</td><td>待确认</td></tr>
        <tr><td>音频文件保留周期与删除范围</td><td>待决策</td><td>隐私和本地存储风险</td><td>产品 / 法务</td><td>待确认</td></tr>
        <tr><td>正式反馈邮箱与隐私主体信息</td><td>风险</td><td>发布审核和用户联系</td><td>运营 / 法务</td><td>待替换</td></tr>
        <tr><td>Android/iOS 真机兼容性</td><td>风险</td><td>麦克风、文件选择器、分享行为差异</td><td>客户端</td><td>需回归</td></tr>
      </tbody></table></div></div>`},
    {id:'release',title:'发布与验证',html:`
      <div class="appendix"><h2>发布与验证</h2><div class="grid-2">
        <div class="metric"><b>发布范围</b><strong>Android 优先，iOS 同步验收</strong><span>Android API 24+；iOS 完成真机回归后发布</span></div>
        <div class="metric"><b>关键回归</b><strong>录音 / 文件 / 转写 / 重试 / 删除</strong><span>覆盖胜利路径及全部失败恢复</span></div>
      </div>
      <h4>测试重点</h4><ul class="quick-list"><li>中文、英文和混合语言录音；1、2、3 位以上发言人。</li><li>音频/视频文件格式、25 MB 边界、文件选择取消和读取失败。</li><li>麦克风首次授权、拒绝授权、录音中断和过短录音。</li><li>处理失败重试、重复点击、弱网和接口返回不完整。</li><li>删除后本地笔记、Markdown 与来源媒体同步删除。</li><li>设置页五项文案与浅色视觉；语言切换和弹层关闭。</li></ul>
      <div class="check"><b>发布门槛</b>P0 功能全部通过；无阻断级崩溃；隐私/协议完成法务复核；正式邮箱和版本号已替换；至少完成一轮 Android 真机回归。</div>
      </div>`}
  ],
  architecture: [
    {id:'ia',title:'信息架构与页面清单',html:`
      <div class="section-card"><h2>信息架构与页面清单</h2><div class="grid-2"><div><h4>一级导航</h4><ul class="quick-list"><li>首页：最近笔记、搜索入口、设置、添加笔记</li><li>笔记：全部笔记、搜索、筛选、排序、设置</li></ul><h4>二级页面</h4><ul class="quick-list"><li>添加笔记弹窗</li><li>录音页 / 麦克风权限提示 / 丢弃录音确认</li><li>处理中 / 处理失败</li><li>笔记详情 / 原始转写 / 编辑笔记</li><li>設定 / 意见反馈 / 协议 / 隐私 / 应用信息</li></ul></div><div><h4>弹层与对话框</h4><ul class="quick-list"><li>排序方式</li><li>编辑发言人名称</li><li>文件超过 25 MB</li><li>笔记更多菜单与删除确认</li><li>语言设置</li></ul><h4>页面 ID</h4><p class="small">SCR-001 启动页；SCR-002 首页；SCR-003 笔记；SCR-004 添加；SCR-005 录音；SCR-006 处理；SCR-007 详情；SCR-008 编辑；SCR-009 設定；SCR-010 反馈。</p></div></div></div>`},
    {id:'flows',title:'核心用户流程',html:`
      <div class="section-card"><h2>核心用户流程</h2>
        <div class="flow"><svg viewBox="0 0 920 420" role="img" aria-label="声笺 AI 核心流程">
          <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="#64748b"/></marker></defs>
          <rect x="25" y="35" width="170" height="58" rx="9" fill="#eefaf8" stroke="#0ea5a8"/><text x="110" y="70" text-anchor="middle" font-size="17" fill="#15303a">启动页</text>
          <rect x="245" y="35" width="190" height="58" rx="9" fill="#f4f7fa" stroke="#415b70"/><text x="340" y="70" text-anchor="middle" font-size="17" fill="#152536">首页 / 笔记</text>
          <rect x="485" y="35" width="180" height="58" rx="9" fill="#f4f7fa" stroke="#415b70"/><text x="575" y="70" text-anchor="middle" font-size="17" fill="#152536">添加笔记</text>
          <rect x="715" y="35" width="180" height="58" rx="9" fill="#f4f7fa" stroke="#415b70"/><text x="805" y="70" text-anchor="middle" font-size="17" fill="#152536">录音 / 文件</text>
          <rect x="715" y="145" width="180" height="58" rx="9" fill="#eefaf8" stroke="#0ea5a8"/><text x="805" y="180" text-anchor="middle" font-size="17" fill="#15303a">AI 处理</text>
          <rect x="485" y="255" width="180" height="58" rx="9" fill="#f4f7fa" stroke="#415b70"/><text x="575" y="290" text-anchor="middle" font-size="17" fill="#152536">笔记详情</text>
          <rect x="245" y="255" width="190" height="58" rx="9" fill="#f4f7fa" stroke="#415b70"/><text x="340" y="290" text-anchor="middle" font-size="17" fill="#152536">内容 / 原始转写</text>
          <rect x="25" y="255" width="170" height="58" rx="9" fill="#fff5e8" stroke="#c19744"/><text x="110" y="290" text-anchor="middle" font-size="17" fill="#684b14">编辑 / 导出 / 删除</text>
          <path d="M195,64 H245" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/><path d="M435,64 H485" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/><path d="M665,64 H715" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/><path d="M805,93 V145" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/><path d="M805,203 V255 H665" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/><path d="M575,313 H435" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/><path d="M245,284 H195" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>
          <text x="805" y="230" text-anchor="middle" font-size="13" fill="#64748b">成功</text><text x="575" y="135" text-anchor="middle" font-size="13" fill="#64748b">失败 → 重试 / 返回</text>
        </svg></div>
        <div class="table-wrap"><table><thead><tr><th>流程 ID</th><th>场景</th><th>主路径</th><th>异常 / 恢复</th></tr></thead><tbody>
          <tr><td>FLOW-001</td><td>录音生成笔记</td><td>添加笔记 → 录音 → 处理 → 详情</td><td>权限拒绝返回权限页；少于 1 秒提示；失败可重试</td></tr>
          <tr><td>FLOW-002</td><td>文件生成笔记</td><td>添加笔记 → 选择文件 → 处理 → 详情</td><td>取消选择停留原页；超限可取消或体验模式继续</td></tr>
          <tr><td>FLOW-003</td><td>检索笔记</td><td>笔记 Tab → 搜索 / 筛选 / 排序 → 详情</td><td>无结果清空搜索；返回保留筛选和排序</td></tr>
          <tr><td>FLOW-004</td><td>编辑发言人</td><td>详情 → 原始转写 → 姓名 → 保存</td><td>空名称阻止保存；保存失败保留输入</td></tr>
          <tr><td>FLOW-005</td><td>删除笔记</td><td>更多 → 删除 → 确认 → 列表</td><td>取消不删除；确认后删除本地关联文件</td></tr>
        </tbody></table></div></div>`},
    {id:'release-check',title:'发版待确认',html:`
      <div class="section-card"><h2>发版待确认</h2><div class="note risk"><b>以下项目不影响原型评审，但会影响发布验收：</b>需要在开发或联调前给出明确负责人和截止时间。</div><div class="table-wrap"><table><thead><tr><th>待确认项</th><th>需拍板内容</th><th>建议牵头</th><th>影响模块</th></tr></thead><tbody>
        <tr><td>AI 服务与模型</td><td>确认转写/总结模型、支持格式、成本和失败码</td><td>AI 研发 / 产品</td><td>处理中、转写、文件导入</td></tr>
        <tr><td>说话人分离规格</td><td>确认最多人数、返回格式、姓名保存和失败退化</td><td>产品 / AI 研发</td><td>原始转写</td></tr>
        <tr><td>本地数据删除</td><td>确认源媒体、Markdown 与索引的删除边界</td><td>客户端 / 产品</td><td>删除、隐私</td></tr>
        <tr><td>文件大小上限</td><td>确认 25 MB 是否适用于全部服务商与视频</td><td>后端 / 产品</td><td>文件导入</td></tr>
        <tr><td>正式邮箱与法务文案</td><td>替换示例邮箱并完成协议/隐私复核</td><td>运营 / 法务</td><td>反馈、设置</td></tr>
      </tbody></table></div></div>`}
  ]
};
