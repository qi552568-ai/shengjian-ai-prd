window.PRD = {
  summaryCards: [
    {label:'界面范围',value:'27 个状态',desc:'覆盖启动、首页、笔记、录音、处理、设置与反馈'},
    {label:'核心链路',value:'媒体 → 笔记',desc:'录音 / 音频 / 视频统一转成结构化 AI 笔记'},
    {label:'输入方式',value:'3 种',desc:'录音、音频文件、视频文件（本地抽音轨）'},
    {label:'视觉体系',value:'Blue Theme',desc:'主色 #2563EB，浅蓝底 + 白色卡片 + 大圆角'},
    {label:'免费额度',value:'每日 2 次',desc:'失败自动归还；剩余次数在添加弹层展示'},
    {label:'文件限制',value:'25 MB / 30 分钟',desc:'超限不创建任务，提示压缩后重试'}
  ],
  screens: [
    {id:'01',name:'启动页',file:'01_splash.png',target:'splash'},
    {id:'02',name:'首页 · 有笔记',file:'02_home_notes.png',target:'home'},
    {id:'03',name:'首页 · 空状态',file:'03_home_empty.png',target:'home'},
    {id:'04',name:'添加笔记弹层',file:'04_add_sheet.png',target:'add'},
    {id:'05',name:'笔记库',file:'05_library.png',target:'library'},
    {id:'06',name:'笔记库 · 空状态',file:'06_library_empty.png',target:'library'},
    {id:'07',name:'排序方式',file:'07_sort.png',target:'sort'},
    {id:'08',name:'笔记详情 · 内容',file:'08_detail_content.png',target:'detail'},
    {id:'09',name:'转写 · 有音频',file:'09_transcript_audio.png',target:'transcript'},
    {id:'10',name:'转写 · 无音频',file:'10_transcript_plain.png',target:'transcript'},
    {id:'11',name:'编辑笔记',file:'11_edit_note.png',target:'edit'},
    {id:'12',name:'录音中',file:'12_recording.png',target:'recording'},
    {id:'13',name:'麦克风权限',file:'13_permission.png',target:'permission'},
    {id:'14',name:'丢弃录音',file:'14_discard.png',target:'discard'},
    {id:'15',name:'处理中',file:'15_processing.png',target:'processing'},
    {id:'16',name:'处理失败',file:'16_processing_failed.png',target:'processing'},
    {id:'17',name:'设置',file:'17_settings.png',target:'settings'},
    {id:'18',name:'语言设置',file:'18_language.png',target:'language'},
    {id:'19',name:'服务条款',file:'19_terms.png',target:'legal'},
    {id:'20',name:'隐私政策',file:'20_privacy.png',target:'legal'},
    {id:'21',name:'应用信息',file:'21_app_info.png',target:'appinfo'},
    {id:'22',name:'意见反馈',file:'22_feedback.png',target:'feedback'},
    {id:'23',name:'删除笔记',file:'23_delete_note.png',target:'more'},
    {id:'24',name:'编辑发言人',file:'24_edit_speaker.png',target:'speaker'},
    {id:'25',name:'文件超过 25 MB',file:'25_file_large.png',target:'filelimit'},
    {id:'26',name:'笔记更多菜单',file:'26_more_menu.png',target:'more'},
    {id:'27',name:'搜索无结果',file:'27_search_empty.png',target:'sort'}
  ],
  overview: [
    {id:'goals',title:'背景、目标与成功指标',html:`
      <div class="section-card">
        <h2>背景、目标与成功指标</h2>
        <p>会议、访谈、课堂与灵感通常以语音存在，用户真正需要的是可搜索、可编辑、可复用的结论与行动项。1.0.1 已跑通录音 / 文件导入 → AI 转写与结构化总结 → 本地笔记的主链路；1.0.2 的重点不是新增能力，而是把界面升级为统一的 Blue Theme，并为每一个界面状态补齐可执行的交互规则。</p>
        <h4>产品目标</h4>
        <div class="table-wrap"><table><thead><tr><th>目标 ID</th><th>目标</th><th>成功指标</th><th>目标值</th><th>测量方式</th></tr></thead><tbody>
          <tr><td>GOAL-001</td><td>降低单次语音整理成本</td><td>从开始输入到笔记可查看的完成率</td><td>≥ 85%</td><td>埋点 / 可用性测试</td></tr>
          <tr><td>GOAL-002</td><td>验证首次使用闭环</td><td>首次会话创建首篇笔记的比例</td><td>≥ 60%</td><td>EVT-001 / EVT-005</td></tr>
          <tr><td>GOAL-003</td><td>提高转写可用性</td><td>两位以上说话人的转写识别成功</td><td>≥ 90%</td><td>测试集 + 用户反馈</td></tr>
          <tr><td>GOAL-004</td><td>控制失败影响</td><td>失败后 24 小时内重试或返回成功率</td><td>≥ 70%</td><td>EVT-010</td></tr>
          <tr><td>GOAL-005</td><td>保证本地数据可控</td><td>删除笔记后本地文件删除成功率</td><td>100%</td><td>文件系统检查</td></tr>
          <tr><td>GOAL-006</td><td>统一视觉与交互</td><td>27 个界面按本文验收通过率</td><td>100%</td><td>设计走查 + 回归清单</td></tr>
        </tbody></table></div>
        <h4>非目标</h4><ul class="quick-list"><li>1.0.2 不包含账号体系、云同步、多人协作、团队权限和在线支付。</li><li>不承诺所有视频编码均可直接处理；不支持的媒体需用户先转换。</li><li>不将 AI 结果定义为事实来源；重要内容必须人工核验。</li><li>不在本版引入暗色模式；录音页为固定的深色沉浸场景。</li></ul>
      </div>`},
    {id:'users',title:'用户、场景与范围',html:`
      <div class="section-card"><h2>用户、场景与范围</h2>
        <div class="table-wrap"><table><thead><tr><th>角色</th><th>主要任务</th><th>痛点</th><th>限制</th></tr></thead><tbody>
          <tr><td>知识工作者</td><td>整理会议、访谈与电话沟通</td><td>信息散、行动项遗漏</td><td>建议单文件 ≤ 25 MB / 30 分钟</td></tr>
          <tr><td>学生与研究者</td><td>把课程、访谈转成结构化笔记</td><td>回听成本高、无法快速检索</td><td>受本地存储容量限制</td></tr>
          <tr><td>创作者</td><td>快速记录灵感并形成大纲</td><td>输入快、整理慢</td><td>依赖 AI 接口可用性</td></tr>
          <tr><td>首次体验用户</td><td>不配置任何服务也能体验完整流程</td><td>配置门槛高</td><td>每日 2 次免费额度</td></tr>
        </tbody></table></div>
        <h4>核心场景</h4><ol class="quick-list"><li>用户直接录音，结束后获得结构化笔记和带时间戳的原始转写。</li><li>用户上传音频或视频，AI 提取语音并生成摘要、要点和行动清单。</li><li>用户在 Mine 中搜索、按来源筛选、按时间或时长排序并进入详情。</li><li>用户在原始转写中区分多位发言人，并统一修改发言人名称。</li><li>用户导出 PDF / Word、复制 Markdown，或删除笔记及本地源文件。</li></ol>
        <h4>范围与优先级</h4><div class="table-wrap"><table><thead><tr><th>范围项</th><th>优先级</th><th>说明</th></tr></thead><tbody>
          <tr><td>启动页、Home、Mine、底部导航</td><td><span class="priority p0">P0</span></td><td>完整导航与首次进入</td></tr>
          <tr><td>添加笔记弹层、录音、音频 / 视频导入</td><td><span class="priority p0">P0</span></td><td>核心输入路径</td></tr>
          <tr><td>AI 处理中、失败恢复、额度归还</td><td><span class="priority p0">P0</span></td><td>核心价值与容错</td></tr>
          <tr><td>笔记详情、转写、发言人重命名、编辑</td><td><span class="priority p0">P0</span></td><td>内容消费与修订</td></tr>
          <tr><td>搜索、来源筛选、时间 / 时长排序</td><td><span class="priority p0">P0</span></td><td>笔记检索效率</td></tr>
          <tr><td>导出、复制、删除</td><td><span class="priority p1">P1</span></td><td>内容流转与数据治理</td></tr>
          <tr><td>设置、语言、协议、隐私、应用信息、反馈</td><td><span class="priority p1">P1</span></td><td>发布必需</td></tr>
          <tr><td>云同步、团队协作、支付、暗色模式</td><td><span class="priority p2">P2</span></td><td>非本版范围</td></tr>
        </tbody></table></div>
      </div>`},
    {id:'changes',title:'1.0.2 改版范围与变更清单',html:`
      <div class="section-card"><h2>1.0.2 改版范围与变更清单</h2>
        <p>本版以原型 27 个界面为唯一视觉基准。下表用于对齐“相对 1.0.1 改了什么”，避免开发沿用旧版布局。</p>
        <div class="table-wrap"><table><thead><tr><th>模块</th><th>1.0.1</th><th>1.0.2（本版）</th><th>影响</th></tr></thead><tbody>
          <tr><td>全局视觉</td><td>浅绿 / 米白，圆角中等</td><td>Blue Theme：浅蓝底 #F6F8FD、白卡、主色 #2563EB、大圆角</td><td>全量页面</td></tr>
          <tr><td>底部导航</td><td>首页 / 笔记</td><td>Home / Mine，选中为深蓝并加粗</td><td>导航与状态保持</td></tr>
          <tr><td>首页</td><td>最近笔记 + 搜索入口</td><td>品牌头图 + 搜索框 + View all + 常驻 Add note 主按钮</td><td>HOM-01</td></tr>
          <tr><td>笔记库</td><td>标题 + 来源筛选</td><td>My notes + 数量 pill + 搜索 + 四个筛选 chip</td><td>LIB-01</td></tr>
          <tr><td>排序</td><td>最新 / 最早</td><td>Newest / Oldest / Longest（按时长）</td><td>SRCH-01</td></tr>
          <tr><td>详情</td><td>摘要、要点、行动项</td><td>Key takeaway 卡片 + 要点 / 行动项状态 pill</td><td>DET-01</td></tr>
          <tr><td>转写</td><td>分段列表 + 播放器</td><td>统计卡（时长 / 发言人数 / 片段数）+ 发言人 chip + 音频条</td><td>TRN-01</td></tr>
          <tr><td>录音</td><td>浅色页面</td><td>深色沉浸式：计时、38 段波形、白色停止键</td><td>REC-01</td></tr>
          <tr><td>处理</td><td>分步状态</td><td>四步清单 + 独立失败页 + 额度归还文案</td><td>PRO-01</td></tr>
          <tr><td>设置</td><td>五项列表</td><td>品牌卡 + 两组卡片 + 版本号 v1.0.2</td><td>SET-01</td></tr>
          <tr><td>语言</td><td>中文 / English / 跟随系统</td><td>系统默认 / 简体中文 / 繁体中文 / English</td><td>LNG-01</td></tr>
          <tr><td>反馈</td><td>描述 + 联系方式</td><td>说明卡 + 描述 + 联系方式 + 最多 3 张截图</td><td>FBK-01</td></tr>
          <tr><td>超限提示</td><td>确认弹窗</td><td>首页底部深色 toast（25 MB）</td><td>FIL-01</td></tr>
        </tbody></table></div>
        <div class="note risk"><b>兼容提醒：</b>1.0.2 沿用既有后端接口与本地数据结构；改版不应改变笔记 JSON 字段、Markdown 结构与导出格式，避免旧笔记读取失败。</div>
      </div>`},
    {id:'principles',title:'设计原则',html:`
      <div class="section-card"><h2>设计原则</h2>
        <div class="grid-2">
          <div class="metric"><b>P1 · 单手可达</b><strong>主操作固定在拇指区</strong><span>Add note、停止录音、保存等主按钮位于屏幕下半部；顶部只放返回与低频操作。</span></div>
          <div class="metric"><b>P2 · 状态可见</b><strong>任何等待都有反馈</strong><span>处理四步、上传、保存、导出均显示进行中状态，禁止无反馈的静默等待。</span></div>
          <div class="metric"><b>P3 · 不打断</b><strong>破坏性操作必须二次确认</strong><span>删除笔记、丢弃录音统一使用弹窗确认，并明确后果与范围。</span></div>
          <div class="metric"><b>P4 · 一致</b><strong>同一控件同一行为</strong><span>底部弹层、中心弹窗、toast、筛选 chip 在全站使用同一套规范。</span></div>
          <div class="metric"><b>P5 · 本地可控</b><strong>数据留在本机</strong><span>笔记、Markdown 与源媒体默认本地保存；删除即彻底删除。</span></div>
          <div class="metric"><b>P6 · 可恢复</b><strong>失败不产生半成品</strong><span>处理失败不写入笔记；重试幂等；免费额度失败自动归还。</span></div>
        </div>
      </div>`}
  ],
  architecture: [
    {id:'ia',title:'信息架构与页面地图',html:`
      <div class="section-card"><h2>信息架构与页面地图</h2>
        <p>产品采用“双层底部导航 + 全局面板 + 栈式二级页”的结构。Home 负责最近内容与快速创建，Mine 负责全量检索；Add note 是所有输入的唯一入口；详情页承载内容消费，更多菜单承载导出与删除。</p>
        <div class="flow">
          <svg viewBox="0 0 960 620" role="img" aria-label="页面地图">
            <defs>
              <marker id="arw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#9DB4D4"/>
              </marker>
            </defs>
            <g font-family="-apple-system,PingFang SC,Microsoft YaHei,sans-serif" font-size="12">
              <rect x="20" y="26" width="110" height="52" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="75" y="57" text-anchor="middle" fill="#1E3A5F">启动页 01</text>
              <rect x="180" y="26" width="120" height="52" rx="12" fill="#2563EB"/><text x="240" y="57" text-anchor="middle" fill="#fff">Home 02/03</text>
              <rect x="340" y="26" width="110" height="52" rx="12" fill="#2563EB"/><text x="395" y="57" text-anchor="middle" fill="#fff">Mine 05/06</text>
              <rect x="490" y="26" width="140" height="52" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="560" y="57" text-anchor="middle" fill="#1E3A5F">搜索无结果 27</text>
              <rect x="690" y="26" width="130" height="52" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="755" y="57" text-anchor="middle" fill="#1E3A5F">设置 17</text>

              <rect x="180" y="130" width="150" height="52" rx="12" fill="#EAF1FF" stroke="#9CBCF0"/><text x="255" y="161" text-anchor="middle" fill="#1D4ED8">Add note 弹层 04</text>
              <rect x="690" y="130" width="200" height="52" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="790" y="155" text-anchor="middle" fill="#1E3A5F">语言 18 · 反馈 22</text><text x="790" y="172" text-anchor="middle" fill="#64748B" font-size="10.5">条款 19 · 隐私 20 · 关于 21</text>

              <rect x="20" y="240" width="120" height="52" rx="12" fill="#0F2557"/><text x="80" y="271" text-anchor="middle" fill="#fff">录音 12/13/14</text>
              <rect x="165" y="240" width="100" height="52" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="215" y="271" text-anchor="middle" fill="#1E3A5F">音频文件</text>
              <rect x="290" y="240" width="100" height="52" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="340" y="271" text-anchor="middle" fill="#1E3A5F">视频文件</text>
              <rect x="430" y="240" width="170" height="52" rx="12" fill="#FFF7ED" stroke="#F3D4A9"/><text x="515" y="271" text-anchor="middle" fill="#9A5B0A">超限 toast 25</text>

              <rect x="165" y="350" width="150" height="52" rx="12" fill="#E4EDFF" stroke="#9CBCF0"/><text x="240" y="381" text-anchor="middle" fill="#1D4ED8">处理中 15</text>
              <rect x="20" y="350" width="115" height="52" rx="12" fill="#FDECEC" stroke="#F3C4C4"/><text x="77" y="381" text-anchor="middle" fill="#B4232A">失败 16</text>

              <rect x="165" y="460" width="150" height="52" rx="12" fill="#2563EB"/><text x="240" y="491" text-anchor="middle" fill="#fff">详情 08/23</text>
              <rect x="350" y="460" width="120" height="52" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="410" y="491" text-anchor="middle" fill="#1E3A5F">转写 09/10</text>
              <rect x="510" y="460" width="120" height="52" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="570" y="491" text-anchor="middle" fill="#1E3A5F">更多 26</text>
              <rect x="670" y="460" width="150" height="52" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="745" y="491" text-anchor="middle" fill="#1E3A5F">导出 / 删除 23</text>

              <rect x="350" y="560" width="120" height="44" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="410" y="587" text-anchor="middle" fill="#1E3A5F">发言人 24</text>
              <rect x="510" y="560" width="120" height="44" rx="12" fill="#F3F7FF" stroke="#C7D9F5"/><text x="570" y="587" text-anchor="middle" fill="#1E3A5F">编辑 11</text>

              <g stroke="#9DB4D4" stroke-width="1.6" fill="none">
                <path d="M130 52 H180" marker-end="url(#arw)"/>
                <path d="M300 52 H340" marker-end="url(#arw)"/>
                <path d="M450 52 H490" marker-end="url(#arw)"/>
                <path d="M240 78 V130" marker-end="url(#arw)"/>
                <path d="M255 182 V240" marker-end="url(#arw)" opacity="0"/>
                <path d="M255 182 C255 210 120 210 80 240" marker-end="url(#arw)"/>
                <path d="M255 182 C255 205 215 215 215 240" marker-end="url(#arw)"/>
                <path d="M255 182 C255 205 340 215 340 240" marker-end="url(#arw)"/>
                <path d="M80 292 C80 330 170 320 200 350" marker-end="url(#arw)"/>
                <path d="M215 292 V350" marker-end="url(#arw)"/>
                <path d="M340 292 C340 325 285 325 270 350" marker-end="url(#arw)"/>
                <path d="M240 402 V460" marker-end="url(#arw)"/>
                <path d="M165 376 H135" marker-end="url(#arw)"/>
                <path d="M315 486 H350" marker-end="url(#arw)"/>
                <path d="M470 486 H510" marker-end="url(#arw)"/>
                <path d="M630 486 H670" marker-end="url(#arw)"/>
                <path d="M410 512 V560" marker-end="url(#arw)"/>
                <path d="M570 512 V560" marker-end="url(#arw)"/></g>
              <g stroke="#B9CBE4" stroke-width="1.4" fill="none" stroke-dasharray="5 5">
                <path d="M240 26 C300 0 470 0 690 26" marker-end="url(#arw)"/>
                <path d="M755 78 V130" marker-end="url(#arw)"/>
                <path d="M330 156 C380 190 405 220 430 248" marker-end="url(#arw)"/>
              </g>
            </g>
          </svg>
          <div class="flow-legend"><span><i style="background:#2563EB"></i>主页面</span><span><i style="background:#EAF1FF;border:1px solid #9CBCF0"></i>弹层 / 面板</span><span><i style="background:#0F2557"></i>沉浸式页面</span><span><i style="background:#FFF7ED;border:1px solid #F3D4A9"></i>提示 / 异常</span></div>
        </div>
        <h4>层级说明</h4>
        <div class="table-wrap"><table><thead><tr><th>层级</th><th>页面</th><th>职责</th><th>导航方式</th></tr></thead><tbody>
          <tr><td>L0 启动</td><td>01 启动页</td><td>品牌识别与初始化</td><td>自动进入 Home，无返回</td></tr>
          <tr><td>L1 主 Tab</td><td>02/03 Home，05/06 Mine，27 搜索</td><td>最近内容、全量检索、设置入口</td><td>底部导航；搜索为 Mine 内联态</td></tr>
          <tr><td>L2 全局面板</td><td>04 Add note，07 Sort，18 语言</td><td>输入方式、排序、语言选择</td><td>底部弹层，可下滑或点遮罩关闭</td></tr>
          <tr><td>L3 任务页</td><td>12 录音，13 权限，15/16 处理</td><td>完成一次媒体采集与处理</td><td>栈式推入，处理期间禁止返回</td></tr>
          <tr><td>L4 内容页</td><td>08 详情，09/10 转写，11 编辑</td><td>阅读、播放、修改笔记</td><td>栈式推入，返回保留列表状态</td></tr>
          <tr><td>L5 对话框</td><td>14 丢弃，23 删除，24 发言人，21 关于</td><td>二次确认或轻量信息</td><td>中心弹窗，不改变页面栈</td></tr>
          <tr><td>Global</td><td>17 设置，19 条款，20 隐私，22 反馈，25 超限</td><td>设置与支持</td><td>栈式推入 / toast</td></tr>
        </tbody></table></div>
      </div>`},
    {id:'nav',title:'导航、返回与状态保持',html:`
      <div class="section-card"><h2>导航、返回与状态保持</h2>
        <p>底部导航只有 Home 与 Mine 两项。所有二级页使用栈式推入；返回时不得重建上一页，必须恢复离开时的滚动位置、搜索词、来源筛选与排序方式。</p>
        <div class="table-wrap"><table><thead><tr><th>起点</th><th>动作</th><th>目标</th><th>返回行为</th><th>状态保持</th></tr></thead><tbody>
          <tr><td>启动页</td><td>初始化完成</td><td>Home</td><td>不可返回启动页</td><td>默认 Home，清空临时弹层</td></tr>
          <tr><td>Home</td><td>点击 View all</td><td>Mine</td><td>底部 Tab 切换，非返回</td><td>Mine 保留上次筛选与滚动</td></tr>
          <tr><td>Home</td><td>点击搜索框</td><td>首页内联搜索（拉起键盘）</td><td>键盘返回先收键盘</td><td>停留 Home，搜索词与滚动保留</td></tr>
          <tr><td>Home / Mine</td><td>点击笔记卡片</td><td>详情</td><td>返回原 Tab</td><td>滚动位置、筛选、搜索、排序全部保留</td></tr>
          <tr><td>Home / Mine</td><td>点击设置</td><td>设置</td><td>返回原 Tab</td><td>Tab 状态不变</td></tr>
          <tr><td>设置</td><td>点击语言 / 反馈 / 条款 / 隐私 / 关于</td><td>对应面板</td><td>返回设置</td><td>设置页滚动位置保留</td></tr>
          <tr><td>任意 Tab</td><td>点击 Add note</td><td>Add note 弹层</td><td>返回关闭弹层</td><td>背景 Tab 不变，不切换页面</td></tr>
          <tr><td>录音页</td><td>点击关闭 / 系统返回</td><td>丢弃确认</td><td>继续录音则停留</td><td>计时不中断</td></tr>
          <tr><td>处理页</td><td>系统返回 / 手势返回</td><td>禁止返回</td><td>不响应并提示处理中</td><td>任务继续</td></tr>
          <tr><td>详情</td><td>切换 Note / Transcript</td><td>同页 Tab</td><td>不离开页面</td><td>两个 Tab 各自保留滚动位置</td></tr>
          <tr><td>编辑</td><td>返回且未保存</td><td>放弃修改确认</td><td>取消则停留编辑</td><td>已输入内容保留</td></tr>
        </tbody></table></div>
        <h4>导航硬性规则</h4>
        <ul class="quick-list">
          <li>底部导航不承载二级页；进入详情、录音、处理、设置时必须隐藏底部导航。</li>
          <li>再次点击当前 Tab，列表滚动到顶部；双击间隔 &lt; 400 ms 视为一次。</li>
          <li>从详情删除笔记后，返回 Mine 并刷新计数与列表；不得返回到已删除的详情。</li>
          <li>搜索无结果（27）属于 Mine 的搜索态，不是独立页面；返回键先清空搜索，再退出搜索态。</li>
          <li>Add note 弹层打开时不改变当前 Tab；关闭后焦点回到触发按钮。</li>
        </ul>
      </div>`},
    {id:'design',title:'Blue Theme 设计规范',html:`
      <div class="section-card"><h2>Blue Theme 设计规范</h2>
        <p>以下色值、圆角与字号取自原型主题定义，开发不得自行替换近似色。深色仅用于录音 / 权限等沉浸场景与 toast。</p>
        <h4>色彩</h4>
        <div class="swatches">
          <div class="swatch"><div class="chip" style="background:#2563EB"></div><div class="txt"><b>Primary · 主色</b>#2563EB<br>主按钮、选中态、强调文字</div></div>
          <div class="swatch"><div class="chip" style="background:#1D4ED8"></div><div class="txt"><b>Primary Deep</b>#1D4ED8<br>导航选中、深色强调</div></div>
          <div class="swatch"><div class="chip" style="background:#E4EDFF"></div><div class="txt"><b>Mint · 浅蓝容器</b>#E4EDFF<br>图标底、选中底、标签底</div></div>
          <div class="swatch"><div class="chip" style="background:#F3F7FF"></div><div class="txt"><b>Mint Soft</b>#F3F7FF<br>卡片浅底、信息块</div></div>
          <div class="swatch"><div class="chip" style="background:#F6F8FD"></div><div class="txt"><b>Cream · 页面底色</b>#F6F8FD<br>全站浅色背景</div></div>
          <div class="swatch"><div class="chip" style="background:#0B1220"></div><div class="txt"><b>Ink · 主文字</b>#0B1220<br>标题与正文</div></div>
          <div class="swatch"><div class="chip" style="background:#64748B"></div><div class="txt"><b>Muted · 次文字</b>#64748B<br>说明、时间、占位</div></div>
          <div class="swatch"><div class="chip" style="background:#E2E8F2"></div><div class="txt"><b>Line · 分割线</b>#E2E8F2<br>卡片描边、分隔</div></div>
          <div class="swatch"><div class="chip" style="background:#0F2557"></div><div class="txt"><b>Navy · 深色容器</b>#0F2557<br>toast、深色强调</div></div>
          <div class="swatch"><div class="chip" style="background:#E5484D"></div><div class="txt"><b>Coral · 危险</b>#E5484D<br>删除、停止、错误</div></div>
          <div class="swatch"><div class="chip" style="background:#B45309"></div><div class="txt"><b>Warning</b>#B45309<br>Pending、待处理</div></div>
          <div class="swatch"><div class="chip" style="background:#0EA5E9"></div><div class="txt"><b>Sky · 辅助</b>#0EA5E9<br>音频来源、次图标</div></div>
        </div>
        <h4>文字层级</h4>
        <div class="type-row"><span class="tag">页面大标题</span><span class="demo" style="font-size:26px;font-weight:800;letter-spacing:-.4px">My notes</span><span class="small">24–26 px / 800</span></div>
        <div class="type-row"><span class="tag">详情标题</span><span class="demo" style="font-size:23px;font-weight:800;line-height:1.3">Product weekly · Scope review</span><span class="small">23 px / 800 / 1.3</span></div>
        <div class="type-row"><span class="tag">区块标题</span><span class="demo" style="font-size:17px;font-weight:800">Recent notes</span><span class="small">15–17 px / 800</span></div>
        <div class="type-row"><span class="tag">卡片标题</span><span class="demo" style="font-size:14.5px;font-weight:700">Product weekly · Scope review</span><span class="small">14–15 px / 700</span></div>
        <div class="type-row"><span class="tag">正文</span><span class="demo" style="font-size:13px">AI is understanding the content and organizing it.</span><span class="small">12.5–13 px / 1.6</span></div>
        <div class="type-row"><span class="tag">辅助文字</span><span class="demo" style="font-size:11.5px;color:#64748B">Nov 30, 2026 10:20 · Recording · 13 min</span><span class="small">11–11.5 px / 400</span></div>
        <div class="type-row"><span class="tag">标签 / pill</span><span class="demo"><span class="pill" style="font-size:10.5px;padding:3px 8px">Organized</span></span><span class="small">10–10.5 px / 700</span></div>
        <h4>圆角、间距与阴影</h4>
        <div class="grid-3">
          <div class="metric"><b>圆角</b><strong>10 / 14 / 20 / 28</strong><span>标签 10；输入与卡片 14–20；底部弹层顶部 28；按钮 999</span></div>
          <div class="metric"><b>页面边距</b><strong>20 px</strong><span>左右统一 20，卡片内 12–16，区块间距 14–20</span></div>
          <div class="metric"><b>阴影</b><strong>0 8 18 / 1E3A8A 20%</strong><span>仅用于悬浮按钮、菜单、toast；静态卡片用描边不用阴影</span></div>
        </div>
        <h4>核心组件</h4>
        <div class="comp-grid">
          <div class="comp"><b>主按钮 Primary</b><span>高 50，全宽，圆角 999，底色 #2563EB，白字 700；禁用态透明度 40%。</span></div>
          <div class="comp"><b>次按钮 / 文本按钮</b><span>取消用中性色文本按钮；危险操作使用 #E5484D 文本或描边。</span></div>
          <div class="comp"><b>筛选 chip</b><span>高 30，圆角 999；选中蓝底白字，未选中白底 1 px 描边。</span></div>
          <div class="comp"><b>状态 pill</b><span>Organized：蓝底浅蓝字；Pending：浅橙底棕字；字号 9.5–10.5。</span></div>
          <div class="comp"><b>底部弹层 Sheet</b><span>顶部 28 圆角 + 42×4 拖拽条；遮罩 #0B1220 40%；最大高度 560。</span></div>
          <div class="comp"><b>中心弹窗 Dialog</b><span>宽 300，圆角 20，左右 20 内边距；按钮右对齐，危险确认红色。</span></div>
          <div class="comp"><b>Toast</b><span>#0F2557 深蓝底，圆角 14，白字 12，右侧 Got it；位于底部导航上方 84 px。</span></div>
          <div class="comp"><b>图标按钮</b><span>40×40，圆角 13，白底 1 px 描边；图标 19–20。</span></div>
        </div>
      </div>`},
    {id:'interaction',title:'全局交互规范',html:`
      <div class="section-card"><h2>全局交互规范</h2>
        <p>以下规则对所有页面生效；单页规则与本节冲突时，以单页规则为准，并在评审中记录原因。</p>
        <div class="table-wrap"><table><thead><tr><th>类别</th><th>规则</th><th>验收</th></tr></thead><tbody>
          <tr><td>底部弹层</td><td>打开时背景压暗并禁止滚动；点遮罩、下滑超过 80 px 或系统返回关闭；关闭后焦点回到触发元素。</td><td>三种关闭方式均不改变页面状态</td></tr>
          <tr><td>中心弹窗</td><td>仅用于确认与轻量信息；不允许点击遮罩关闭破坏性确认（删除 / 丢弃）。</td><td>误触遮罩不会丢失数据</td></tr>
          <tr><td>Toast</td><td>同时只存在一个；默认 4 s 自动消失；可手动 Got it / 关闭；不遮挡主按钮。</td><td>连续触发时替换上一条而非堆叠</td></tr>
          <tr><td>加载</td><td>超过 300 ms 才显示 loading，避免闪烁；按钮 loading 时禁用重复点击；骨架屏仅用于列表首屏。</td><td>重复点击不产生重复任务</td></tr>
          <tr><td>空状态</td><td>66 px 圆角图标 + 15 px 标题 + 12 px 说明；说明不超过两行；提供明确下一步。</td><td>空态与网络错误文案可区分</td></tr>
          <tr><td>错误</td><td>必须说明发生了什么、是否影响数据、下一步怎么做；技术错误码只写入日志，不直接展示给用户。</td><td>错误页均有重试或返回</td></tr>
          <tr><td>权限</td><td>权限请求前说明用途；拒绝后给出可恢复路径；永久拒绝引导到系统设置。</td><td>拒绝后不出现死循环弹窗</td></tr>
          <tr><td>键盘</td><td>输入页底部操作按钮随键盘上移；点击空白收起键盘；多行输入支持换行。</td><td>键盘弹出不遮挡保存按钮</td></tr>
          <tr><td>手势</td><td>iOS 支持右滑返回；Android 支持系统返回；处理中页面拦截返回。</td><td>返回行为与本文导航表一致</td></tr>
          <tr><td>无障碍</td><td>触摸目标 ≥ 44×44；文字对比度 ≥ 4.5:1；图标按钮提供语义标签；支持系统字体缩放与减少动态效果。</td><td>TalkBack / VoiceOver 可完成主流程</td></tr>
          <tr><td>多语言</td><td>支持系统默认、简体中文、繁体中文、English；布局按 30% 文本膨胀预留；暂不支持 RTL。</td><td>四种语言无截断、无重叠</td></tr>
          <tr><td>数据一致</td><td>笔记列表、详情、搜索结果共用同一数据源；编辑或删除后所有入口同步刷新。</td><td>返回列表立即可见变更</td></tr>
        </tbody></table></div>
      </div>`}
  ],
  features: [
    {id:'splash',code:'1.0.2 · SPL-01',title:'启动页与冷启动',priority:'P0',
      images:[{src:'assets/pages/01_splash.png',caption:'启动页 · 品牌 Logo、加载指示与浅蓝光晕'}],
      summary:'应用冷启动后先展示品牌页：Logo、产品名 AI Note、副标题与加载指示。初始化完成后自动进入 Home，不提供任何可点击控件。',
      steps:[
        '系统启动图消失后进入 Flutter 启动页，背景使用 #F8FAFF → #F6F8FD → #E8F0FF 渐变，左上、右下各有一个浅蓝光晕。',
        '品牌区垂直居中：86 px Logo、AI Note（30 px / 800）、副标题 Turn voices into structured notes（13 px）。',
        '加载指示在品牌区下方 42 px 处持续旋转，表示本地数据读取与免费额度刷新正在进行。',
        '初始化完成且展示时长达到最短 1.2 s 后，以 300 ms 淡入进入 Home；初始化超过 3 s 时先进入 Home，剩余任务后台继续。'
      ],
      rules:[
        '启动页不响应点击、长按与返回；系统返回键不得回到启动页。',
        '本地数据读取失败不得进入空白首页：进入 Home 并显示列表错误态与重试入口，同时在日志记录失败原因。',
        '额度刷新失败不阻塞启动，添加笔记弹层显示“额度获取失败，稍后重试”，入口保持可用但提交前再次校验。',
        '减少动态效果开启时保留静态品牌页，只缩短或取消淡入，不取消加载指示。',
        '启动页不重复播放：从二级页返回 Home 不再经过启动页。'
      ],
      states:[
        ['初始化中','Logo + 旋转加载指示，页面无交互','等待'],
        ['初始化完成（≥1.2 s）','300 ms 淡入切换到 Home','自动进入 Home'],
        ['初始化超时（>3 s）','直接进入 Home，列表显示骨架屏','可下拉刷新'],
        ['本地数据失败','Home 显示“读取笔记失败”与重试','重试 / 继续使用'],
        ['额度接口失败','正常进入 Home，额度区显示获取失败','进入弹层后重试']
      ],
      accept:['冷启动 3 s 内可见 Home，且无白屏。','返回键在 Home 不会回到启动页。','数据失败时首页有可执行的恢复入口。'],
      gap:'品牌命名需统一：原型展示 AI Note，中文版为“声笺 AI”；建议按语言切换，不在同一界面混用。'},
    {id:'home',code:'1.0.2 · HOM-01',title:'Home 首页与底部导航',priority:'P0',
      images:[{src:'assets/pages/02_home_notes.png',caption:'Home · 有笔记：最近笔记、搜索、View all 与 Add note'},{src:'assets/pages/03_home_empty.png',caption:'Home · 空状态：引导首次创建'}],
      summary:'Home 展示品牌头、搜索入口、最近笔记与常驻 Add note 主按钮，底部为 Home / Mine 两个 Tab。空状态只保留引导卡，不显示 View all。',
      steps:[
        '进入 Home 读取本地笔记，按创建时间倒序取最近 4 条，使用紧凑卡片展示标题、日期、时长、来源与状态。',
        '点击笔记卡片进入详情；点击 View all 切换到 Mine 并展示全部笔记；点击首页搜索框在当前位置拉起键盘输入，不跳转 Mine。',
        '输入关键词时实时过滤全部笔记（标题 / 摘要 / 来源）；无匹配显示搜索空态，点击清除按钮恢复最近笔记。',
        '点击右上角设置图标进入设置页；点击底部 Add note 或悬浮主按钮打开添加笔记弹层。',
        '点击底部 Mine 切换到笔记库；再次点击当前 Tab，列表滚动到顶部。'
      ],
      rules:[
        '有笔记时显示 Recent notes 与最近 4 条；无笔记时显示 No notes yet 空状态卡，并隐藏 View all。',
        '空状态文案固定为“Record a voice note or import audio / video to create your first AI note”，不在首页再放第二个创建按钮，避免重复入口。',
        'Add note 固定悬浮在底部导航上方 16 px，列表滚动时位置不变，始终可一次点击打开弹层。',
        '首页卡片为只读摘要，不提供滑动删除、长按菜单等隐藏操作；所有管理操作进入详情后的更多菜单。',
        '首页搜索框为内联输入：点击即聚焦并拉起键盘，输入时实时过滤全部笔记，不使用搜索框跳转 Mine。',
        '搜索键盘弹出时隐藏 Add note 主按钮，避免遮挡；清空关键词后恢复最近 4 条与主按钮。',
        '切换 Tab 必须保留 Mine 的滚动、搜索词、来源筛选与排序；返回 Home 时保留 Home 滚动位置。',
        '底部导航仅两项：Home（首页图标）与 Mine（文档图标）；选中态为 #1D4ED8，未选中为 #94A3B8。'
      ],
      states:[
        ['有笔记','显示最近 4 条 + View all + Add note','点击卡片 / View all / Add note'],
        ['无笔记','显示 No notes yet 引导卡 + Add note，隐藏 View all','点击 Add note 创建'],
        ['读取中（>300 ms）','显示 2–3 条骨架卡','等待，可切换 Tab'],
        ['读取失败','显示错误卡与 Retry','重试'],
        ['额度为 0','Add note 仍可打开弹层，但三个入口置灰','查看重置说明']
      ],
      accept:['任意状态下 Add note 一次点击即可打开弹层。','空状态不出现 View all。','从 Mine 切回 Home 再切回 Mine，筛选与搜索保持。','底部导航在 4 种语言下不换行、不截断。'],
      gap:'最近笔记数量固定为 4 条，是否改为 5 条需与设计确认；本版按 4 条实现。'},
    {id:'add',code:'1.0.2 · ADD-01',title:'Add note 弹层与免费额度',priority:'P0',
      images:[{src:'assets/pages/04_add_sheet.png',caption:'Add note · 剩余额度、限制说明与三种输入方式'}],
      summary:'Add note 是全站唯一输入入口，使用底部弹层承载录音、音频文件与视频文件，并展示今日剩余免费次数与文件限制。',
      steps:[
        '点击任意 Add note 打开弹层；背景压暗并禁止滚动，弹层顶部显示拖拽条。',
        '标题下方展示剩余额度（如 2 free notes left today），再展示限制说明 Up to 25 MB per file; 30 minutes or less recommended。',
        '点击 Recording：关闭弹层并推入录音页；点击 Audio file / Video file：关闭弹层并调起系统文件选择器。',
        '选择文件成功后进入处理页；取消选择回到原页面，不创建空笔记；点击遮罩、下滑或系统返回关闭弹层。'
      ],
      rules:[
        '三个入口必须分别携带 sourceType = recording / audio / video，不得复用同一媒体类型。',
        '剩余额度为 0 时三个入口置灰不可点，文案改为“今日免费次数已用完，明日重置”；不得进入录音或选择器。',
        '单文件上限 25 MB；选择文件后先校验大小，超限不创建任务，按 FIL-01 显示 toast。',
        '视频只提取音轨，画面不上传；音频支持 m4a / mp3 / wav，视频支持 mp4 / mov / m4v（以选择器过滤为准）。',
        '重复点击同一入口时立即进入 loading 并锁定其他入口，防止重复打开选择器或重复创建任务。',
        '弹层关闭后焦点回到触发按钮；额度每次打开时刷新，提交成功后立即扣减并刷新文案。'
      ],
      states:[
        ['额度 > 0','三个入口可点，显示剩余次数','选择输入方式'],
        ['额度 = 0','入口置灰，显示用完文案','等待次日 / 查看说明'],
        ['选择文件中','入口显示 loading，其他入口禁用','等待系统选择器返回'],
        ['取消选择','弹层已关闭，停留原页面','可再次打开'],
        ['文件超限','关闭弹层，显示 25 MB toast','压缩后重试'],
        ['额度刷新失败','显示“额度获取失败”，入口暂不可点','点击重试']
      ],
      accept:['三个入口分别进入正确流程，媒体类型不串。','额度为 0 时无法进入任何输入流程。','取消文件选择不产生空笔记。','连续点击不会打开两个选择器。'],
      gap:'额度文案写“today”，但后端为 24 小时滚动额度；需统一为本地自然日 00:00 重置或改写文案，避免用户误解。'},
    {id:'library',code:'1.0.2 · LIB-01',title:'Mine 笔记库与来源筛选',priority:'P0',
      images:[{src:'assets/pages/05_library.png',caption:'Mine · 标题、数量 pill、搜索与来源筛选'},{src:'assets/pages/06_library_empty.png',caption:'Mine · 无笔记空状态'}],
      summary:'Mine 展示全部笔记，支持来源筛选与搜索；标题右侧的数量 pill 显示当前结果数，列表卡片包含标题、日期、时长、来源与状态。',
      steps:[
        '进入 Mine 读取全部笔记，默认 All 筛选，按当前排序方式展示；标题右侧显示“N notes”。',
        '点击 All / Recording / Audio / Video 切换单一来源筛选，列表立即刷新，数量 pill 同步为当前结果数。',
        '在搜索框输入关键词，实时过滤标题、摘要与来源文件名；点击卡片进入详情。',
        '从详情返回时恢复离开前的筛选、搜索词、排序与滚动位置。'
      ],
      rules:[
        '来源筛选为单选，重复点击当前项不取消选择；至少保持一个选中项。',
        '数量 pill 显示当前筛选与搜索后的结果数，而非全部笔记数；为 0 时仍显示“0 notes”。',
        '空状态区分三种情况：无任何笔记（引导创建）、筛选无结果（提示切换来源）、搜索无结果（进入 27 搜索态）。',
        '卡片点击区域为整张卡片；不提供左滑删除，删除统一从详情更多菜单进入。',
        '列表使用 BouncingScrollPhysics，底部预留 120 px 避免被导航遮挡。',
        '下拉刷新仅重新读取本地数据并重算数量，不触发 AI 任务。'
      ],
      states:[
        ['有笔记','列表 + 数量 pill + 筛选','筛选 / 搜索 / 进入详情'],
        ['无任何笔记','No notes yet 引导卡（保留筛选条）','打开 Add note'],
        ['筛选无结果','“该来源暂无笔记”+ 清除筛选','切回 All'],
        ['搜索无结果','进入 27 搜索态','修改或清空关键词'],
        ['数据读取失败','错误卡 + Retry','重试']
      ],
      accept:['切换筛选后列表与数量在 300 ms 内更新。','返回详情后筛选与滚动位置不变。','三种空状态文案可区分。'],
      gap:'筛选无结果的原型未单独出图，本文按通用空态规范定义，需设计补充视觉稿。'},
    {id:'sort',code:'1.0.2 · SRCH-01',title:'排序方式与搜索无结果',priority:'P0',
      images:[{src:'assets/pages/07_sort.png',caption:'Sort options · 最新 / 最早 / 最长'},{src:'assets/pages/27_search_empty.png',caption:'搜索无结果 · 保留关键词与清除入口'}],
      summary:'排序支持最新优先、最早优先与最长优先三种方式；搜索为实时过滤，无结果时展示专用空态并保留关键词。',
      steps:[
        '点击 Mine 标题区的排序图标打开 Sort options 底部弹层，当前选项显示单选高亮。',
        '选择任一选项后立即重新排序、关闭弹层并回到列表顶部；点击遮罩关闭不改变当前排序。',
        '在搜索框输入关键词，300 ms 防抖后过滤标题、摘要与来源文件名；输入框右侧显示清除按钮。',
        '无匹配时展示 27 搜索态：Search 标题、带关键词的搜索框、No matching notes 与建议文案；清空关键词恢复列表。'
      ],
      rules:[
        'Newest first 按 createdAt 倒序；Oldest first 按 createdAt 正序；Longest first 按 duration 倒序，时长相同再按 createdAt 倒序。',
        '搜索忽略首尾空格与大小写；空字符串视为未搜索；不支持拼音与模糊纠错（本版）。',
        '搜索、来源筛选与排序可组合生效，顺序为先筛选 → 再搜索 → 最后排序。',
        '搜索无结果时数量 pill 显示 0，底部导航仍保持 Mine 选中（原型 27 显示 Home 选中，需修正为 Mine）。',
        '清空搜索后恢复原筛选与排序，不清空来源筛选。',
        '排序方式在当前会话内保留；是否跨启动持久化待确认。'
      ],
      states:[
        ['默认','Newest first 选中','切换排序'],
        ['选择最早','列表正序，弹层关闭','继续浏览'],
        ['选择最长','按时长倒序，弹层关闭','继续浏览'],
        ['搜索中无结果','27 搜索态 + 关键词 + 清除按钮','清空 / 修改关键词'],
        ['搜索有结果','列表实时过滤，数量更新','进入详情']
      ],
      accept:['三种排序结果与定义一致，切换后列表立即更新。','遮罩关闭不改变排序。','搜索与筛选组合结果正确。','清空搜索恢复列表且保留筛选。'],
      gap:'原型未体现排序入口位置（搜索框右侧没有图标）；建议在 My notes 标题右侧、数量 pill 旁增加排序图标，并在设计稿中补充。另：27 的底部导航选中项应为 Mine。'},
    {id:'detail',code:'1.0.2 · DET-01',title:'笔记详情 · 内容结构',priority:'P0',
      images:[{src:'assets/pages/08_detail_content.png',caption:'详情 · Key takeaway、要点、行动项与 AI 提示'}],
      summary:'详情页以 Note / Transcript 双 Tab 展示。Note 包含 Key takeaway、Key points、Action items 与 Important 提示；顶部仅保留返回与更多菜单。',
      steps:[
        '从列表点击卡片进入详情，默认停留在 Note Tab，页面滚动到顶部。',
        '顶部展示返回、更多菜单；正文依次为标题、元信息（日期 · 来源 · 时长）、Tab、Key takeaway、Key points、Action items、Important。',
        '点击 Transcript 切换到转写；再次点击 Note 返回内容，两个 Tab 各自保留滚动位置。',
        '点击更多打开 26 菜单；点击返回回到原列表并保持列表状态。'
      ],
      rules:[
        'Key takeaway 使用浅蓝渐变卡，必须完整展示，不截断；无摘要时整卡隐藏并在 Key points 前显示“暂无摘要”。',
        'Key points 每项显示圆点、正文与状态 pill（Organized）；Action items 每项显示复选框图标、正文与 Pending。',
        '本版行动项复选框仅展示，不可勾选；点击不改变状态（待确认是否开放完成状态）。',
        'Important 提示固定在内容末尾，长期可见，文案为“AI notes are generated automatically and may contain errors. Verify important details.”。',
        '标题最多 2 行，超出省略；元信息一行，超出省略，不换行。',
        '页面背景为 #F6F8FD，卡片白底 1 px 描边；内容区左右 20 px。'
      ],
      states:[
        ['正常','完整展示四块内容','切换 Tab / 更多菜单'],
        ['无摘要','隐藏 Key takeaway','查看要点'],
        ['无要点','显示“暂无要点”','—'],
        ['无行动项','显示“暂无行动项”','—'],
        ['笔记已被删除','返回列表并提示“笔记不存在”','回到 Mine']
      ],
      accept:['两个 Tab 可自由切换且互不重置滚动。','Important 提示始终可见。','返回后列表状态不变。'],
      gap:'原型详情页没有编辑入口，但存在 11 编辑页；建议在更多菜单增加 Edit note，否则编辑页不可达。行动项是否可勾选也需产品确认。'},
    {id:'transcript',code:'1.0.2 · TRN-01',title:'原始转写与音频播放',priority:'P0',
      images:[{src:'assets/pages/09_transcript_audio.png',caption:'转写 · 统计卡、发言人 chip、分段与底部播放条'},{src:'assets/pages/10_transcript_plain.png',caption:'转写 · 无音频：隐藏播放条'}],
      summary:'转写按发言人分段展示，顶部提供时长 / 发言人数 / 片段数统计；有音频时底部显示播放条，可播放与拖动进度。',
      steps:[
        '切换到 Transcript Tab，顶部显示统计卡：12:22 Duration、2 Speakers、6 Segments。',
        '统计卡下方为发言人 chip（Speaker 1 蓝、Speaker 2 紫），正文按时间戳分段，每段显示时间、发言人、文本。',
        '有音频时底部固定播放条：播放/暂停、当前时间、进度条、总时长；点击进度条跳转，点击时间戳跳转到对应片段。',
        '点击发言人 chip 或分段中的发言人名称打开 24 编辑发言人弹窗；返回后名称立即更新。'
      ],
      rules:[
        '分段按 startTime 升序；时间戳格式 mm:ss，超过 1 小时使用 h:mm:ss。',
        '同一 speakerId 的片段使用同一颜色；颜色顺序为蓝、紫、青、橙循环，最多支持 6 位发言人。',
        '有音频时播放条常驻底部，不随内容滚动；无音频时隐藏播放条，内容底部预留 20 px。',
        '音频加载失败时播放条禁用并显示“音频加载失败”，不得显示可点击的播放按钮。',
        '转写为空时显示“暂无转写内容”，不显示统计卡与发言人 chip。',
        '播放进度不写入笔记；离开页面后停止播放并释放音频资源。'
      ],
      states:[
        ['有音频','统计 + 分段 + 播放条','播放 / 拖动 / 重命名'],
        ['无音频','统计 + 分段，无播放条','阅读 / 重命名'],
        ['音频加载中','播放条显示 loading，禁用拖动','等待'],
        ['音频加载失败','播放条禁用 + 错误文案','返回或重试'],
        ['转写为空','空态文案','返回 Note']
      ],
      accept:['有音频与无音频两种状态布局正确。','点击时间戳可跳转到对应片段。','离开页面后音频停止。','同一发言人改名后全部片段同步。'],
      gap:'无音频态（10）原型没有说明文案，建议增加“原始音频不可用”提示；是否支持倍速、前后 5 秒跳转尚未定义。'},
    {id:'speaker',code:'1.0.2 · SPK-01',title:'编辑发言人名称',priority:'P0',
      images:[{src:'assets/pages/24_edit_speaker.png',caption:'Edit speaker name · 输入框与取消 / 保存'}],
      summary:'在转写中点击发言人名称打开中心弹窗，修改后统一更新该 speakerId 下的所有片段与 chip。',
      steps:[
        '点击发言人 chip 或任一分段中的发言人名称，打开 Edit speaker name 弹窗，输入框预填当前名称并全选。',
        '输入新名称；点击 Save 校验并保存，点击 Cancel、系统返回或点击遮罩关闭。',
        '保存成功后关闭弹窗，chip 与所有同 speakerId 片段立即更新；重新进入笔记后仍保持。'
      ],
      rules:[
        '名称去除首尾空格后不能为空；最长 20 字符；超长时输入框限制输入并显示计数。',
        '保存时若与其他发言人重名，提示“该名称已被使用”，阻止保存。',
        '仅更新显示名称，不改变 speakerId、分段顺序与音频时间轴。',
        '保存失败保留弹窗与输入内容，并显示可重试错误。',
        '点击遮罩是否关闭需统一：本弹窗允许取消，因此遮罩关闭等同 Cancel。'
      ],
      states:[
        ['打开','预填当前名称并全选','输入 / 取消'],
        ['空名称','Save 置灰或提交时提示','继续输入'],
        ['重名','提示已被使用','修改名称'],
        ['保存中','Save loading，输入框只读','等待'],
        ['保存成功','关闭并刷新全部片段','继续阅读']
      ],
      accept:['改名后所有同 speakerId 片段同步更新。','空名称与重名无法保存。','取消不写入任何修改。'],
      gap:'是否需要“应用到全部笔记”未定义；本版仅作用于当前笔记。'},
    {id:'edit',code:'1.0.2 · EDT-01',title:'编辑笔记内容',priority:'P1',
      images:[{src:'assets/pages/11_edit_note.png',caption:'Edit note · 标题、摘要、要点、行动项与保存'}],
      summary:'编辑页允许修改标题、摘要、关键要点与行动项；保存后同步更新本地索引、Markdown 与详情页。',
      steps:[
        '从详情更多菜单进入编辑（需补充入口），页面预填当前内容，标题输入框自动聚焦并全选。',
        '修改字段；Key points 与 Action items 按“每行一项”编辑，空行自动忽略。',
        '点击顶部 Save 或底部 Save changes 执行校验并保存；成功后返回详情并刷新。',
        '有未保存修改时点击返回，弹出“放弃修改？”确认；取消则留在编辑页。'
      ],
      rules:[
        '标题必填，去除首尾空格后 1–120 字符；为空时阻止保存并定位到标题。',
        '摘要可选，保留换行；要点与行动项可选，每行一项，最多各 50 项。',
        '两个保存按钮行为一致，保存中同时禁用，防止重复提交。',
        '保存失败保留全部输入并显示错误与重试，不退出页面。',
        '保存成功后同步更新列表标题、详情、搜索结果与导出的 Markdown。',
        '本版不编辑原始转写与发言人名称。'
      ],
      states:[
        ['初始','预填内容，无修改','编辑'],
        ['有修改','Save 可点，返回触发确认','保存 / 放弃'],
        ['标题为空','阻止保存，标题下方错误','修正'],
        ['保存中','两个 Save 均 loading','等待'],
        ['保存成功','返回详情并刷新','继续阅读'],
        ['保存失败','保留内容 + 错误提示','重试']
      ],
      accept:['修改后重新进入详情与列表均显示新内容。','标题为空无法保存。','取消不写入本地文件。'],
      gap:'详情页缺少编辑入口（P0 阻塞）；本版不提供转写编辑，若需要应单列需求。'},
    {id:'recording',code:'1.0.2 · REC-01',title:'录音页与实时波形',priority:'P0',
      images:[{src:'assets/pages/12_recording.png',caption:'录音中 · 00:42 计时、38 段波形与停止键'}],
      summary:'录音页为深色沉浸式界面，进入后请求麦克风并开始录音，实时显示计时与音量波形；停止后进入处理页。',
      steps:[
        '从 Add note 点击 Recording 进入；先检查麦克风权限，已授权则立即开始录音。',
        '页面显示 Recording 标签、红点 + Recording now、mm:ss 计时、提示语与 38 段实时波形。',
        '点击底部白色圆形停止键结束录音；录音有效则进入处理页，无效则提示后继续录音。',
        '点击左上角关闭或系统返回，打开丢弃录音确认（14）。'
      ],
      rules:[
        '录音格式为 16 kHz 单声道 AAC（.m4a），波形每 120 ms 更新一次，保留最近 38 个采样。',
        '计时从 00:00 开始，超过 1 小时显示 h:mm:ss；录音中保持屏幕常亮。',
        '停止按钮只响应一次，点击后立即置为 loading 并禁用，防止重复停止。',
        '录音少于 1 秒视为过短：不生成笔记，toast 提示“录音过短，请继续录音”，计时与录音继续。',
        '来电、耳机拔出或系统中断时暂停录音并提示；恢复后由用户决定继续或结束。',
        '录音过程中不写入正式笔记，仅保留临时文件；丢弃时删除临时文件。'
      ],
      states:[
        ['请求权限','显示权限说明或系统弹窗','允许 / 拒绝'],
        ['录音中','计时与波形实时更新，停止键可点','停止 / 关闭'],
        ['停止中','停止键 loading，禁止重复点击','等待处理页'],
        ['过短','toast 提示，继续录音','继续 / 停止'],
        ['中断','暂停并提示','继续 / 结束'],
        ['无权限','进入 13 权限页','授权 / 返回']
      ],
      accept:['授权后 1 s 内开始计时。','波形持续变化，不冻结。','停止只触发一次。','录音不足 1 s 不生成笔记。'],
      gap:'后台录音、锁屏与蓝牙切换的产品策略未定义；本版按“中断即暂停并提示”处理，需真机回归确认。'}    ,{id:'permission',code:'1.0.2 · MIC-01',title:'麦克风权限与恢复',priority:'P0',
      images:[{src:'assets/pages/13_permission.png',caption:'麦克风权限 · 用途说明与授权按钮'}],
      summary:'麦克风被拒绝时进入深色权限页，说明用途并提供 Allow microphone；授权成功后自动开始录音。',
      steps:[
        '首次进入录音页时请求麦克风权限；用户拒绝后展示权限页，不自动重复弹系统框。',
        '权限页显示麦克风关闭图标、标题 Microphone access needed、用途说明与 Allow microphone 主按钮。',
        '点击 Allow microphone：未永久拒绝时再次请求系统权限；已永久拒绝时跳转系统设置。',
        '授权成功后自动返回录音页并开始录音；点击返回或系统返回则放弃本次录音，回到进入前的页面。'
      ],
      rules:[
        '权限文案必须说明“仅在录音时使用麦克风”，不得笼统索取权限。',
        '拒绝后不得循环弹系统权限框；同一会话最多主动请求 2 次。',
        '永久拒绝时按钮文案改为“前往系统设置”，并在返回 App 后重新检测权限状态。',
        '权限页不显示波形与计时；返回不创建空笔记、不扣减额度。',
        'Android 与 iOS 的权限状态判断需分别实现，不得共用布尔值。'
      ],
      states:[
        ['未请求','系统权限弹窗','允许 / 拒绝'],
        ['已拒绝（可再次请求）','权限页 + Allow microphone','再次请求'],
        ['永久拒绝','权限页 + 前往系统设置','打开设置'],
        ['已授权','自动进入录音并计时','录音'],
        ['授权后返回仍拒绝','停留权限页并提示','重试 / 返回']
      ],
      accept:['拒绝后不出现死循环弹窗。','从系统设置授权返回后可直接开始录音。','权限页返回不产生笔记、不扣额度。'],
      gap:'系统设置返回后的自动开始录音是否打扰用户需确认；备选方案是回到录音页显示“点击开始录音”。'},
    {id:'discard',code:'1.0.2 · DSC-01',title:'丢弃录音确认',priority:'P0',
      images:[{src:'assets/pages/14_discard.png',caption:'Discard this recording? · 继续录音 / 丢弃'}],
      summary:'录音未结束时关闭页面必须二次确认，防止误丢录音；确认丢弃后删除临时文件并返回来源页。',
      steps:[
        '录音中点击左上角关闭、系统返回或右滑返回，弹出中心弹窗并暂停波形展示。',
        '点击 Keep recording：关闭弹窗，继续当前录音，计时不重置。',
        '点击 Discard：停止录音、删除临时文件、释放麦克风，返回进入录音前的页面（Home 或 Mine）。',
        '点击弹窗外区域不关闭弹窗；系统返回等同 Keep recording，避免误删。'
      ],
      rules:[
        '弹窗标题固定 Discard this recording?，正文说明“尚未生成笔记，离开将删除”。',
        'Discard 为危险操作，使用 #E5484D 文本；Keep recording 为默认安全操作。',
        '丢弃后不扣减免费额度，因为尚未创建任务。',
        '若录音已停止并进入处理页，则不再显示本弹窗，由处理页规则接管。',
        '连续点击 Discard 只执行一次删除。'
      ],
      states:[
        ['录音中关闭','弹窗出现，录音暂停展示','继续 / 丢弃'],
        ['继续录音','弹窗关闭，计时继续','录音'],
        ['丢弃','删除临时文件并返回','结束'],
        ['删除失败','提示“清理失败”，仍返回但不保留入口','重试清理（后台）']
      ],
      accept:['继续录音后计时连续、波形恢复。','丢弃后临时文件不存在。','遮罩点击不会丢失录音。'],
      gap:'是否需要“保存为草稿”未定义；本版只有继续或丢弃两个选项。'},
    {id:'processing',code:'1.0.2 · PRO-01',title:'AI 处理中与失败恢复',priority:'P0',
      images:[{src:'assets/pages/15_processing.png',caption:'处理中 · 四步状态：读取媒体、转写、提炼、保存'},{src:'assets/pages/16_processing_failed.png',caption:'处理失败 · 具体原因、重试与返回首页'}],
      summary:'处理页串行执行读取媒体、转写语音、提炼洞察、保存笔记四步；成功后自动进入详情，失败时提供重试与返回首页。',
      steps:[
        '从录音结束或文件选择成功后进入，任务自动开始，不需要用户再次确认。',
        '四步按顺序执行：Reading media → Transcribing speech → Finding insights and actions → Saving the note。',
        '已完成步骤显示蓝色勾选，当前步骤显示浅蓝底 + 实心点，未开始步骤显示灰色空心圆与序号。',
        '全部完成后写入笔记并替换页面栈进入详情；任一步失败则进入失败态，展示原因、Retry 与 Back home。'
      ],
      rules:[
        '处理期间禁止返回、禁止关闭 App 内页面；系统返回手势被拦截并提示“正在生成笔记”。',
        '步骤状态只能前进，不回退；重试时从第一步重新开始，不复用失败中间结果。',
        '任务需幂等：同一 taskId 重试不得生成重复笔记；成功后旧任务不可再次提交。',
        '失败文案必须具体（如“AI 服务超时，请重试”），并在末尾说明免费次数已归还。',
        '成功进入详情后，返回应回到 Home 或 Mine，不得回到处理页。',
        '接口超时建议 300 s；超时进入失败态，不无限等待。'
      ],
      states:[
        ['处理中','四步进度 + 旋转指示，无返回','等待'],
        ['读取失败','失败页：文件无法读取','重试 / 返回'],
        ['转写失败','失败页：转写服务异常','重试 / 返回'],
        ['超时','失败页：AI 服务超时，额度已归还','重试 / 返回首页'],
        ['保存失败','失败页：本地保存失败','重试 / 返回'],
        ['成功','自动进入详情，列表新增笔记','阅读']
      ],
      accept:['四步状态随进度正确变化。','重试不产生重复笔记。','失败后额度归还且文案可见。','处理期间无法返回。'],
      gap:'长任务进度百分比与取消能力未定义；本版只展示步骤，不展示百分比，不支持取消。'},
    {id:'filelimit',code:'1.0.2 · FIL-01',title:'文件超过 25 MB',priority:'P0',
      images:[{src:'assets/pages/25_file_large.png',caption:'文件超限 · 首页底部深色 toast 与 Got it'}],
      summary:'选择文件后先校验大小；超过 25 MB 时关闭入口并显示深色 toast，提示压缩后重试，不创建任务、不扣减额度。',
      steps:[
        '在 Add note 选择音频或视频文件，系统选择器返回文件后立即读取大小。',
        '若文件 > 25 MB：关闭 Add note 弹层，停留在 Home / Mine，在底部导航上方 84 px 显示 toast。',
        'toast 文案：File exceeds 25 MB. Compress it and try again.；右侧 Got it 可立即关闭，4 s 后自动消失。',
        '用户压缩文件后可重新打开 Add note 并再次选择。'
      ],
      rules:[
        '大小判断必须发生在创建处理任务与上传之前；超限文件不得读取进内存或上传。',
        '超限不扣减免费额度；toast 不阻断页面其他操作。',
        '同一时间只显示一个 toast；再次触发替换旧 toast 并重置计时。',
        '取消文件选择与超限是两种不同结果：取消无提示，超限必须有提示。',
        '上限集中配置，不在多个页面硬编码 25 MB。'
      ],
      states:[
        ['文件 ≤ 25 MB','关闭弹层并进入处理页','等待生成'],
        ['文件 > 25 MB','toast 提示，停留原页面','压缩后重试'],
        ['文件读取失败','toast“无法读取文件，请重试”','重试'],
        ['toast 显示中','4 s 自动消失或 Got it 关闭','继续操作']
      ],
      accept:['超限文件不产生任务、不扣额度。','toast 不遮挡 Add note 主按钮与底部导航。','压缩后可正常重新选择。'],
      gap:'base64 上传通道的真实原始音频上限约 18.7 MiB，与界面 25 MB 文案不一致（P0 文案风险）；需按实际通道统一上限或改为服务端校验提示。'},
    {id:'more',code:'1.0.2 · MNU-01',title:'更多菜单、导出与删除',priority:'P0',
      images:[{src:'assets/pages/26_more_menu.png',caption:'更多菜单 · PDF / Word / Markdown / 删除'},{src:'assets/pages/23_delete_note.png',caption:'删除笔记 · 不可撤销确认'}],
      summary:'详情右上角更多菜单提供 Export PDF、Export Word、Copy Markdown 与 Delete；删除需二次确认并清理本地笔记、Markdown 与来源媒体。',
      steps:[
        '点击详情右上角更多图标，在按钮下方弹出菜单；点击菜单外区域或系统返回关闭。',
        '点击 Export PDF / Export Word：调用系统分享或保存面板，成功后关闭菜单并 toast “已导出”。',
        '点击 Copy Markdown：复制当前笔记 Markdown 到剪贴板，关闭菜单并 toast “已复制到剪贴板”。',
        '点击 Delete：打开删除确认弹窗；取消保留笔记，确认则删除并返回列表，toast “笔记已删除”。'
      ],
      rules:[
        '同一时间只允许一个导出 / 复制任务；执行中再次点击忽略并保持菜单关闭。',
        '导出失败保留笔记，toast 说明失败原因，不删除任何文件。',
        '删除弹窗必须说明“笔记与本地 Markdown 将永久删除，不可撤销”。',
        '删除范围：笔记索引、Markdown、来源媒体文件；删除后搜索结果与数量同步更新。',
        '删除弹窗点击遮罩不关闭，防止误操作；只能通过 Cancel 或 Delete 结束。',
        '建议在菜单中增加 Edit note，解决编辑页入口缺失。'
      ],
      states:[
        ['菜单打开','四项操作，Delete 红色','选择操作'],
        ['导出中','菜单关闭，显示进行中 toast','等待'],
        ['导出成功','toast 已导出','继续'],
        ['导出失败','toast 失败原因，笔记保留','重试'],
        ['删除确认','中心弹窗，Cancel / Delete','确认或取消'],
        ['删除成功','返回列表 + toast','列表已刷新']
      ],
      accept:['取消删除不改变任何文件。','删除后列表、搜索与磁盘均无该笔记。','导出失败不丢失笔记。','重复点击不产生并发导出。'],
      gap:'是否允许仅删除源媒体而保留笔记未定义；本版按全部删除。删除是否同步清理系统分享缓存也需确认。'},
    {id:'settings',code:'1.0.2 · SET-01',title:'设置页',priority:'P1',
      images:[{src:'assets/pages/17_settings.png',caption:'Settings · 品牌卡、两组菜单与 v1.0.2'}],
      summary:'设置页使用品牌卡 + 两组卡片：语言与意见反馈一组，服务条款、隐私政策与应用信息一组；底部显示版本号。',
      steps:[
        '从 Home 或 Mine 右上角设置进入；左上角返回回到来源 Tab。',
        '点击 Language 打开语言弹层；点击 Feedback 进入反馈页。',
        '点击 Terms of Service / Privacy Policy 打开对应底部弹层；点击 App info 打开关于弹窗。',
        '页面可纵向滚动，底部固定显示“AI Note · v1.0.2”。'
      ],
      rules:[
        '五个菜单项顺序固定：Language、Feedback、Terms of Service、Privacy Policy、App info。',
        'Language 右侧副标题显示当前语言（English / 简体中文 / 繁体中文 / 跟随系统）。',
        'App info 右侧显示当前版本 v1.0.2；版本号必须读取构建信息，不得硬编码。',
        '设置页不显示底部导航；返回后来源 Tab 的滚动与筛选保持不变。',
        '品牌卡文案与关于弹窗保持一致，避免两处描述不同。'
      ],
      states:[
        ['默认','五个菜单项 + 版本号','进入子页'],
        ['语言保存中','语言项显示 loading','等待'],
        ['语言保存失败','toast 失败并回滚显示','重试'],
        ['深色系统主题','本版仍使用浅色主题','—']
      ],
      accept:['五个入口均可到达对应页面。','语言副标题与当前设置一致。','版本号与安装包一致。'],
      gap:'本版不提供账号、清空数据、缓存管理等入口；如运营需要应在后续版本单列。'},
    {id:'language',code:'1.0.2 · LNG-01',title:'语言设置',priority:'P1',
      images:[{src:'assets/pages/18_language.png',caption:'Language · 系统默认 / 简体 / 繁体 / English'}],
      summary:'语言弹层提供系统默认、简体中文、繁体中文与 English 四个选项，选中后立即生效并持久化。',
      steps:[
        '点击设置中的 Language 打开底部弹层，当前语言显示勾选。',
        '点击任一选项：立即写入本地设置、关闭弹层并刷新全站文案；已打开的页面同步更新。',
        '选择 System default 时跟随系统语言；系统语言不在支持列表时回退到 English。'
      ],
      rules:[
        '四个选项顺序固定：System default、Chinese (Simplified)、Chinese (Traditional)、English。',
        '语言切换不重启 App、不丢失当前页面与输入内容；正在录音或处理时禁止切换并提示稍后。',
        'AI 输出语言应同步为目标语言；若接口暂不支持，需在切换后提示“AI 输出仍为原语言”。',
        '保存失败时回滚选中项并 toast 提示。',
        '繁体中文需完整覆盖全部文案，不允许简繁混排。'
      ],
      states:[
        ['打开','当前语言勾选','选择'],
        ['选择成功','立即生效并关闭','继续使用'],
        ['保存失败','回滚 + toast','重试'],
        ['录音 / 处理中','选项禁用并提示','完成后再切换']
      ],
      accept:['四种选择均可生效并在重启后保持。','切换后当前页面不崩溃、不丢输入。','未支持的系统语言回退 English。'],
      gap:'繁体中文文案覆盖度与 AI 翻译能力需确认；本版原型仅展示选项，未验证全部页面。'},
    {id:'legal',code:'1.0.2 · LEG-01',title:'服务条款与隐私政策',priority:'P1',
      images:[{src:'assets/pages/19_terms.png',caption:'Terms of Service · 可滚动底部弹层'},{src:'assets/pages/20_privacy.png',caption:'Privacy Policy · 数据使用与删除说明'}],
      summary:'服务条款与隐私政策使用可滚动的底部弹层展示，内容需覆盖本地存储、AI 媒体发送与删除范围。',
      steps:[
        '点击 Terms of Service 或 Privacy Policy 打开对应弹层，标题在顶部，正文可滚动。',
        '下滑超过 80 px、点击遮罩或系统返回关闭弹层，回到设置页。',
        '正文末尾保留生效日期与联系方式；正式发布前替换占位内容。'
      ],
      rules:[
        '隐私政策必须说明：本地保存哪些数据、何时向 AI 服务发送媒体、保留多久、如何删除。',
        '协议正文不得截断关闭路径；弹层最大高度 560，超出部分内部滚动。',
        '不跳转外部浏览器；如需完整版可在后续版本提供链接。',
        '正文支持文本选择与复制，便于用户保存。',
        '协议版本号与生效日期必须可见，内容更新需提示重新同意（后续版本）。'
      ],
      states:[
        ['打开','标题 + 正文，可滚动','阅读 / 关闭'],
        ['滚动到底','显示生效日期与联系方式','关闭'],
        ['关闭','返回设置页，位置不变','—']
      ],
      accept:['正文可完整滚动阅读。','三种关闭方式均回到设置页。','隐私说明覆盖三类数据行为。'],
      gap:'正式文本、公司主体、联系邮箱与生效日期需法务提供并替换；当前为产品示例文案。'},
    {id:'appinfo',code:'1.0.2 · APP-01',title:'应用信息',priority:'P2',
      images:[{src:'assets/pages/21_app_info.png',caption:'About · 应用名、版本与简介'}],
      summary:'应用信息以中心弹窗展示应用名、版本号与一句话简介，提供 Cancel 关闭。',
      steps:[
        '点击设置中的 App info 打开关于弹窗；展示 AI Note 1.0.2 与产品简介。',
        '点击 Cancel、系统返回或点击遮罩关闭，回到设置页。'
      ],
      rules:[
        '版本号与设置页、安装包保持一致，读取同一配置源。',
        '弹窗不提供检查更新、开源许可、官网等本版未实现入口。',
        '文案与设置页品牌卡一致，避免“声笺 AI / AI Note”混用。'
      ],
      states:[
        ['打开','应用名 + 版本 + 简介','关闭'],
        ['点击遮罩 / Cancel','关闭弹窗','—']
      ],
      accept:['版本号准确。','关闭后设置页状态不变。'],
      gap:'是否需要加入检查更新、用户协议、开源许可列表待定；本版保持最小信息。'},
    {id:'feedback',code:'1.0.2 · FBK-01',title:'意见反馈',priority:'P1',
      images:[{src:'assets/pages/22_feedback.png',caption:'Feedback · 描述、联系方式与最多 3 张截图'}],
      summary:'反馈页收集问题描述、可选联系方式与最多 3 张截图，提交后给出明确的成功或失败反馈。',
      steps:[
        '从设置进入反馈页，顶部为说明卡，往下依次是 Description、Contact (optional)、Add screenshots (optional) 与 Submit feedback。',
        'Description 必填；Contact 可选，填写时校验邮箱或手机号格式；截图最多 3 张，可预览与删除。',
        '点击 Submit feedback：按钮 loading 并锁定页面，成功后返回设置并 toast “感谢反馈”，失败则保留内容并提示重试。'
      ],
      rules:[
        '描述去除首尾空格后 10–1000 字符；为空或过短时在字段下方提示。',
        '联系方式可选；填写后必须是有效邮箱或 8–20 位手机号，否则阻止提交。',
        '截图支持 jpg / png，单张 ≤ 5 MB，最多 3 张；上传前压缩到 ≤ 1 MB，失败则提示并允许移除。',
        '提交需幂等：loading 期间禁止重复点击；失败保留全部输入与截图。',
        '反馈内容不得自动附带逐字稿、音频或 API Key；设备信息需用户同意后再附加。',
        '成功返回设置页，表单清空。'
      ],
      states:[
        ['初始','空表单，Submit 可点但提交时校验','填写'],
        ['描述为空','字段错误提示','补充'],
        ['联系方式格式错误','字段错误提示','修正'],
        ['添加截图','缩略图 + 删除按钮，计数 x/3','预览 / 删除'],
        ['提交中','按钮 loading，页面只读','等待'],
        ['提交成功','返回设置 + toast','—'],
        ['提交失败','保留内容 + 错误提示','重试']
      ],
      accept:['必填与格式校验正确。','最多只能添加 3 张截图。','失败不丢失已填内容。','重复点击只提交一次。'],
      gap:'提交渠道（网关接口 / 邮件 / 第三方工单）与是否附带设备信息、日志需确认；本版按网关接口设计。'}
  ],
  appendices: [
    {id:'matrix',title:'全量页面状态矩阵',html:`
      <div class="appendix"><h2>全量页面状态矩阵</h2>
        <p>27 个界面状态与原型一一对应，作为设计走查与测试用例的基线。</p>
        <div class="table-wrap"><table class="compact"><thead><tr><th>ID</th><th>界面</th><th>类型</th><th>入口</th><th>主操作</th><th>退出 / 下一步</th><th>优先级</th></tr></thead><tbody>
          <tr><td>01</td><td>启动页</td><td>全屏</td><td>冷启动</td><td>自动初始化</td><td>自动进入 Home</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>02</td><td>Home · 有笔记</td><td>Tab</td><td>启动完成</td><td>最近笔记 / Add note</td><td>详情 / Mine / 设置</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>03</td><td>Home · 空状态</td><td>Tab</td><td>无笔记</td><td>Add note</td><td>添加弹层</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>04</td><td>Add note 弹层</td><td>底部弹层</td><td>Add note</td><td>选择输入方式</td><td>录音 / 文件选择器</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>05</td><td>Mine · 笔记库</td><td>Tab</td><td>底部导航</td><td>筛选 / 搜索 / 打开</td><td>详情 / 设置</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>06</td><td>Mine · 空状态</td><td>Tab</td><td>无笔记</td><td>Add note</td><td>添加弹层</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>07</td><td>Sort options</td><td>底部弹层</td><td>排序图标</td><td>选择排序</td><td>关闭并刷新列表</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>08</td><td>详情 · Note</td><td>二级页</td><td>笔记卡片</td><td>阅读 / 切 Tab</td><td>返回列表 / 更多</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>09</td><td>详情 · Transcript 有音频</td><td>二级页 Tab</td><td>详情 Tab</td><td>播放 / 点击发言人</td><td>返回 Note / 改名</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>10</td><td>详情 · Transcript 无音频</td><td>二级页 Tab</td><td>音频缺失</td><td>阅读 / 改名</td><td>返回 Note</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>11</td><td>Edit note</td><td>二级页</td><td>更多菜单（待补）</td><td>编辑并保存</td><td>返回详情</td><td><span class="priority p1">P1</span></td></tr>
          <tr><td>12</td><td>录音中</td><td>沉浸页</td><td>Add note · Recording</td><td>停止 / 关闭</td><td>处理页 / 丢弃弹窗</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>13</td><td>麦克风权限</td><td>沉浸页</td><td>权限被拒绝</td><td>授权</td><td>录音页 / 返回</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>14</td><td>丢弃录音</td><td>中心弹窗</td><td>录音页关闭</td><td>继续 / 丢弃</td><td>录音页 / 来源页</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>15</td><td>处理中</td><td>全屏</td><td>录音停止 / 文件选中</td><td>等待</td><td>详情 / 失败页</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>16</td><td>处理失败</td><td>全屏</td><td>处理异常</td><td>Retry / Back home</td><td>重新处理 / Home</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>17</td><td>Settings</td><td>二级页</td><td>Home / Mine 设置</td><td>进入五个子项</td><td>返回来源 Tab</td><td><span class="priority p1">P1</span></td></tr>
          <tr><td>18</td><td>Language</td><td>底部弹层</td><td>Settings · Language</td><td>选择语言</td><td>关闭并生效</td><td><span class="priority p1">P1</span></td></tr>
          <tr><td>19</td><td>Terms of Service</td><td>底部弹层</td><td>Settings</td><td>阅读</td><td>关闭回设置</td><td><span class="priority p1">P1</span></td></tr>
          <tr><td>20</td><td>Privacy Policy</td><td>底部弹层</td><td>Settings</td><td>阅读</td><td>关闭回设置</td><td><span class="priority p1">P1</span></td></tr>
          <tr><td>21</td><td>About</td><td>中心弹窗</td><td>Settings · App info</td><td>查看版本</td><td>Cancel 关闭</td><td><span class="priority p2">P2</span></td></tr>
          <tr><td>22</td><td>Feedback</td><td>二级页</td><td>Settings · Feedback</td><td>填写并提交</td><td>返回设置</td><td><span class="priority p1">P1</span></td></tr>
          <tr><td>23</td><td>删除笔记</td><td>中心弹窗</td><td>更多菜单 · Delete</td><td>确认删除</td><td>返回列表</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>24</td><td>编辑发言人</td><td>中心弹窗</td><td>点击发言人名称</td><td>改名并保存</td><td>关闭回转写</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>25</td><td>文件超限 toast</td><td>toast</td><td>选择 &gt;25 MB 文件</td><td>Got it</td><td>停留原页面</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>26</td><td>更多菜单</td><td>浮层</td><td>详情右上角</td><td>导出 / 复制 / 删除</td><td>关闭或进入删除</td><td><span class="priority p0">P0</span></td></tr>
          <tr><td>27</td><td>搜索无结果</td><td>Tab 搜索态</td><td>输入无匹配关键词</td><td>清空 / 修改关键词</td><td>恢复列表</td><td><span class="priority p0">P0</span></td></tr>
        </tbody></table></div>
      </div>`},
    {id:'globalstates',title:'全局状态与异常处理',html:`
      <div class="appendix"><h2>全局状态与异常处理</h2>
        <p>所有页面必须实现下列状态，不得只交付“有数据”的胜利路径。</p>
        <div class="table-wrap"><table><thead><tr><th>场景</th><th>界面表现</th><th>用户可做什么</th><th>禁止行为</th></tr></thead><tbody>
          <tr><td>首次启动 / 无数据</td><td>空状态卡 + 明确创建入口</td><td>打开 Add note</td><td>显示空白页或仅显示 0 条</td></tr>
          <tr><td>本地读取中</td><td>&gt;300 ms 显示骨架卡</td><td>等待 / 切换 Tab</td><td>闪烁 loading 或卡死</td></tr>
          <tr><td>本地数据损坏</td><td>保留可读笔记，提示“部分笔记无法读取”</td><td>重试 / 导出日志</td><td>清空全部数据</td></tr>
          <tr><td>AI 接口超时</td><td>失败页 + 具体原因 + 额度已归还</td><td>Retry / Back home</td><td>无限转圈</td></tr>
          <tr><td>额度不足</td><td>Add note 三入口置灰 + 重置说明</td><td>等待重置</td><td>允许进入后提交失败</td></tr>
          <tr><td>文件超限</td><td>深色 toast，停留原页面</td><td>压缩后重试</td><td>上传后才报错</td></tr>
          <tr><td>文件损坏 / 不支持</td><td>toast“无法读取该文件”</td><td>重新选择</td><td>创建空笔记</td></tr>
          <tr><td>麦克风被拒绝</td><td>权限页 + 授权 / 设置引导</td><td>授权 / 返回</td><td>循环弹系统框</td></tr>
          <tr><td>存储空间不足</td><td>保存前提示剩余空间与所需空间</td><td>清理后重试</td><td>写入半成品文件</td></tr>
          <tr><td>网络断开</td><td>本地功能可用；AI 任务失败并提示联网</td><td>查看已有笔记 / 重试</td><td>把网络错误显示为“笔记损坏”</td></tr>
        </tbody></table></div>
      </div>`},
    {id:'fields',title:'字段与校验',html:`
      <div class="appendix"><h2>字段与校验</h2>
        <div class="table-wrap"><table><thead><tr><th>字段</th><th>类型</th><th>必填</th><th>校验规则</th><th>错误反馈</th><th>用途</th></tr></thead><tbody>
          <tr><td>笔记标题</td><td>单行文本</td><td>是</td><td>去空格后 1–120 字符</td><td>“请输入标题” / 超出时限制输入</td><td>列表、详情、导出文件名</td></tr>
          <tr><td>内容摘要</td><td>多行文本</td><td>否</td><td>保留换行，最长 2000 字符</td><td>超长时限制输入</td><td>Key takeaway</td></tr>
          <tr><td>关键要点 / 行动项</td><td>多行文本</td><td>否</td><td>每行一项；空行忽略；各最多 50 项</td><td>超出时提示</td><td>结构化展示</td></tr>
          <tr><td>发言人名称</td><td>单行文本</td><td>是</td><td>去空格后 1–20 字符；不可与本笔记其他发言人重名</td><td>“请输入名称” / “该名称已被使用”</td><td>统一更新同一 speakerId</td></tr>
          <tr><td>搜索关键词</td><td>单行文本</td><td>否</td><td>去首尾空格；忽略大小写；最长 80 字符</td><td>无结果时进入搜索空态</td><td>标题 / 摘要 / 来源文件名</td></tr>
          <tr><td>导入文件</td><td>音频 / 视频</td><td>是</td><td>单文件 ≤ 25 MB；音频 m4a / mp3 / wav；视频 mp4 / mov / m4v</td><td>“File exceeds 25 MB” toast</td><td>转写与来源保留</td></tr>
          <tr><td>反馈描述</td><td>多行文本</td><td>是</td><td>去空格后 10–1000 字符</td><td>“请至少输入 10 个字符”</td><td>问题定位</td></tr>
          <tr><td>联系方式</td><td>单行文本</td><td>否</td><td>邮箱或 8–20 位手机号</td><td>“请输入有效的邮箱或手机号”</td><td>回访</td></tr>
          <tr><td>反馈截图</td><td>图片</td><td>否</td><td>jpg / png；单张 ≤ 5 MB；最多 3 张</td><td>“最多上传 3 张” / “图片过大”</td><td>辅助定位</td></tr>
          <tr><td>语言</td><td>枚举</td><td>是</td><td>System / zh-Hans / zh-Hant / en</td><td>保存失败回滚并 toast</td><td>全站文案与 AI 输出</td></tr>
          <tr><td>排序方式</td><td>枚举</td><td>是</td><td>newest / oldest / longest</td><td>不适用</td><td>笔记列表顺序</td></tr>
        </tbody></table></div>
      </div>`},
    {id:'copy',title:'界面文案对照表',html:`
      <div class="appendix"><h2>界面文案对照表</h2>
        <p>原型截图为英文版，下表给出中文基线。所有文案进入本地化资源，不得在代码中硬编码。</p>
        <div class="table-wrap"><table class="compact"><thead><tr><th>英文（原型）</th><th>中文</th><th>出现位置</th></tr></thead><tbody>
          <tr><td>AI Note</td><td>声笺 AI</td><td>启动页、首页、设置、关于</td></tr>
          <tr><td>Turn voices into structured notes</td><td>把语音变成结构化笔记</td><td>启动页、首页副标题</td></tr>
          <tr><td>Search title, summary or source</td><td>搜索标题、摘要或来源</td><td>Home 搜索框</td></tr>
          <tr><td>Recent notes</td><td>最近笔记</td><td>Home 区块</td></tr>
          <tr><td>View all</td><td>查看全部</td><td>Home 右上</td></tr>
          <tr><td>No notes yet</td><td>还没有笔记</td><td>Home / Mine 空态</td></tr>
          <tr><td>Record a voice note or import audio / video to create your first AI note</td><td>录一段语音，或导入音频 / 视频，创建你的第一篇 AI 笔记</td><td>空态说明</td></tr>
          <tr><td>Add note</td><td>添加笔记</td><td>主按钮、弹层标题</td></tr>
          <tr><td>2 free notes left today</td><td>今日剩余 2 次免费</td><td>Add note 弹层</td></tr>
          <tr><td>Up to 25 MB per file; 30 minutes or less recommended</td><td>单个文件不超过 25 MB，建议 30 分钟以内</td><td>Add note 弹层</td></tr>
          <tr><td>Recording</td><td>录音</td><td>输入方式、详情元信息</td></tr>
          <tr><td>Record live and generate instantly</td><td>实时录音并立即生成</td><td>录音入口说明</td></tr>
          <tr><td>Audio file</td><td>音频文件</td><td>输入方式</td></tr>
          <tr><td>m4a / mp3 / wav supported</td><td>支持 m4a / mp3 / wav</td><td>音频入口说明</td></tr>
          <tr><td>Video file</td><td>视频文件</td><td>输入方式</td></tr>
          <tr><td>Audio track extracted automatically</td><td>自动提取音轨</td><td>视频入口说明</td></tr>
          <tr><td>My notes</td><td>我的笔记</td><td>Mine 标题</td></tr>
          <tr><td>2 notes</td><td>2 篇笔记</td><td>Mine 数量 pill</td></tr>
          <tr><td>Search notes</td><td>搜索笔记</td><td>Mine 搜索框</td></tr>
          <tr><td>All / Recording / Audio / Video</td><td>全部 / 录音 / 音频 / 视频</td><td>来源筛选</td></tr>
          <tr><td>Sort options</td><td>排序方式</td><td>排序弹层</td></tr>
          <tr><td>Newest first / Oldest first / Longest first</td><td>最新优先 / 最早优先 / 最长优先</td><td>排序选项</td></tr>
          <tr><td>No matching notes</td><td>没有找到匹配的笔记</td><td>搜索空态</td></tr>
          <tr><td>Try another keyword or check the source filter.</td><td>换个关键词，或检查来源筛选。</td><td>搜索空态说明</td></tr>
          <tr><td>Key takeaway</td><td>核心结论</td><td>详情内容</td></tr>
          <tr><td>Key points</td><td>关键要点</td><td>详情内容</td></tr>
          <tr><td>Action items</td><td>行动项</td><td>详情内容</td></tr>
          <tr><td>Organized / Pending</td><td>已整理 / 待处理</td><td>状态 pill</td></tr>
          <tr><td>Important</td><td>重要提示</td><td>详情末尾</td></tr>
          <tr><td>AI notes are generated automatically and may contain errors. Verify important details.</td><td>AI 笔记由模型自动生成，可能存在错误，请核验重要信息。</td><td>免责声明</td></tr>
          <tr><td>Duration / Speakers / Segments</td><td>时长 / 发言人数 / 片段数</td><td>转写统计卡</td></tr>
          <tr><td>Edit speaker name</td><td>编辑发言人名称</td><td>发言人弹窗</td></tr>
          <tr><td>Edit note</td><td>编辑笔记</td><td>编辑页</td></tr>
          <tr><td>Save changes</td><td>保存修改</td><td>编辑页</td></tr>
          <tr><td>Recording now</td><td>正在录音</td><td>录音页</td></tr>
          <tr><td>Keep quiet and tap below to stop</td><td>保持安静，点击下方停止</td><td>录音页</td></tr>
          <tr><td>Tap to stop</td><td>点击停止</td><td>录音页</td></tr>
          <tr><td>Microphone access needed</td><td>需要麦克风权限</td><td>权限页</td></tr>
          <tr><td>Allow microphone</td><td>允许使用麦克风</td><td>权限页</td></tr>
          <tr><td>Discard this recording?</td><td>放弃这段录音？</td><td>丢弃弹窗</td></tr>
          <tr><td>Keep recording / Discard</td><td>继续录音 / 放弃</td><td>丢弃弹窗</td></tr>
          <tr><td>Creating your note</td><td>正在生成笔记</td><td>处理页</td></tr>
          <tr><td>Reading media / Transcribing speech / Finding insights and actions / Saving the note</td><td>读取媒体 / 转写语音 / 提炼洞察 / 保存笔记</td><td>处理页四步</td></tr>
          <tr><td>Processing failed</td><td>处理失败</td><td>失败页</td></tr>
          <tr><td>Retry / Back home</td><td>重试 / 返回首页</td><td>失败页</td></tr>
          <tr><td>File exceeds 25 MB. Compress it and try again.</td><td>文件超过 25 MB，请压缩后重试。</td><td>超限 toast</td></tr>
          <tr><td>Export PDF / Export Word / Copy Markdown / Delete</td><td>导出 PDF / 导出 Word / 复制 Markdown / 删除</td><td>更多菜单</td></tr>
          <tr><td>Delete this note?</td><td>删除这篇笔记？</td><td>删除弹窗</td></tr>
          <tr><td>The note and its local Markdown file will be removed permanently.</td><td>笔记与本地 Markdown 文件将被永久删除。</td><td>删除弹窗正文</td></tr>
          <tr><td>Settings / Language / Feedback</td><td>设置 / 语言 / 意见反馈</td><td>设置页</td></tr>
          <tr><td>Terms of Service / Privacy Policy / App info</td><td>服务条款 / 隐私政策 / 应用信息</td><td>设置页</td></tr>
          <tr><td>System default / Chinese (Simplified) / Chinese (Traditional) / English</td><td>跟随系统 / 简体中文 / 繁体中文 / English</td><td>语言弹层</td></tr>
          <tr><td>About / Cancel</td><td>关于 / 取消</td><td>关于弹窗</td></tr>
          <tr><td>Description / Contact (optional)</td><td>问题描述 / 联系方式（选填）</td><td>反馈页</td></tr>
          <tr><td>Add screenshots (optional) / Up to 3</td><td>添加截图（选填）/ 最多 3 张</td><td>反馈页</td></tr>
          <tr><td>Submit feedback</td><td>提交反馈</td><td>反馈页</td></tr>
        </tbody></table></div>
      </div>`},
    {id:'nfr',title:'非功能需求',html:`
      <div class="appendix"><h2>非功能需求</h2>
        <div class="table-wrap"><table><thead><tr><th>需求 ID</th><th>类别</th><th>要求</th><th>验收方式</th></tr></thead><tbody>
          <tr><td>NFR-001</td><td>性能</td><td>首页与笔记列表本地读取 ≤ 1 s；筛选 / 排序 / 搜索反馈 ≤ 300 ms</td><td>真机性能测试</td></tr>
          <tr><td>NFR-002</td><td>启动</td><td>冷启动 3 s 内可见 Home；超过 3 s 先进入首页并后台继续初始化</td><td>冷启动 20 次统计</td></tr>
          <tr><td>NFR-003</td><td>可靠性</td><td>处理失败不生成半成品笔记；重试幂等；重复点击不产生重复任务</td><td>故障注入测试</td></tr>
          <tr><td>NFR-004</td><td>隐私</td><td>媒体仅在创建任务时发送；不在日志、崩溃上报中记录音频、逐字稿或 API Key</td><td>抓包 + 日志审查</td></tr>
          <tr><td>NFR-005</td><td>数据删除</td><td>删除笔记同步删除索引、Markdown 与来源媒体；删除后不可恢复</td><td>文件系统检查</td></tr>
          <tr><td>NFR-006</td><td>无障碍</td><td>触摸目标 ≥ 44×44；对比度 ≥ 4.5:1；主要流程可用 TalkBack / VoiceOver 完成</td><td>辅助功能检查</td></tr>
          <tr><td>NFR-007</td><td>兼容性</td><td>Android API 24+；iOS 需真机回归后声明支持；4 种语言无截断</td><td>设备矩阵测试</td></tr>
          <tr><td>NFR-008</td><td>安全</td><td>API Key 使用系统安全存储；导出文件不包含密钥；分享使用系统面板</td><td>安全审查</td></tr>
          <tr><td>NFR-009</td><td>电量与存储</td><td>录音 30 分钟电量消耗可接受；临时文件在成功或丢弃后清理</td><td>真机长时测试</td></tr>
          <tr><td>NFR-010</td><td>视觉一致性</td><td>27 个界面色值、圆角、字号、间距与本文设计规范一致</td><td>设计走查</td></tr>
        </tbody></table></div>
      </div>`},
    {id:'analytics',title:'数据分析建议',html:`
      <div class="appendix"><h2>数据分析建议</h2>
        <p class="small">以下事件用于验证 1.0.2 的导航与交互改版效果；不得记录原始音频、逐字稿全文、反馈正文或 API Key。</p>
        <div class="table-wrap"><table><thead><tr><th>事件 ID</th><th>事件</th><th>触发时机</th><th>关键属性</th><th>回答的问题</th></tr></thead><tbody>
          <tr><td>EVT-001</td><td>app_open</td><td>启动页初始化完成</td><td>app_version, language, platform</td><td>启动成功率与版本分布</td></tr>
          <tr><td>EVT-002</td><td>tab_switch</td><td>Home / Mine 切换</td><td>from_tab, to_tab</td><td>两个 Tab 的使用比例</td></tr>
          <tr><td>EVT-003</td><td>add_note_open</td><td>Add note 弹层展示</td><td>source_tab, has_notes, quota_left</td><td>输入入口使用频率</td></tr>
          <tr><td>EVT-004</td><td>input_selected</td><td>选择录音 / 音频 / 视频</td><td>input_type</td><td>输入方式偏好</td></tr>
          <tr><td>EVT-005</td><td>note_created</td><td>笔记成功保存</td><td>source_type, duration_bucket, speaker_count</td><td>核心闭环完成率</td></tr>
          <tr><td>EVT-006</td><td>recording_discarded</td><td>确认丢弃录音</td><td>recorded_seconds</td><td>误录与中断比例</td></tr>
          <tr><td>EVT-007</td><td>file_rejected</td><td>文件超限 / 无法读取</td><td>size_mb, media_type, reason</td><td>25 MB 限制影响</td></tr>
          <tr><td>EVT-008</td><td>speaker_renamed</td><td>发言人名称保存</td><td>speaker_count</td><td>发言人功能使用率</td></tr>
          <tr><td>EVT-009</td><td>sort_changed</td><td>排序方式变更</td><td>sort_order</td><td>时长排序是否被使用</td></tr>
          <tr><td>EVT-010</td><td>processing_failed</td><td>处理失败</td><td>step, error_code, source_type</td><td>失败步骤与恢复率</td></tr>
          <tr><td>EVT-011</td><td>note_exported</td><td>PDF / Word / Markdown 成功</td><td>format</td><td>导出价值验证</td></tr>
          <tr><td>EVT-012</td><td>note_deleted</td><td>删除成功</td><td>source_type, note_age_days</td><td>删除与数据治理</td></tr>
          <tr><td>EVT-013</td><td>language_changed</td><td>语言保存成功</td><td>from, to, system_language</td><td>多语言需求分布</td></tr>
          <tr><td>EVT-014</td><td>feedback_submitted</td><td>反馈提交成功</td><td>has_contact, screenshot_count, entry</td><td>反馈渠道有效性</td></tr>
        </tbody></table></div>
      </div>`},
    {id:'risks',title:'依赖、风险与待决策',html:`
      <div class="appendix"><h2>依赖、风险与待决策</h2>
        <div class="table-wrap"><table><thead><tr><th>项目</th><th>类型</th><th>影响</th><th>建议负责人</th><th>状态</th></tr></thead><tbody>
          <tr><td>版本号不一致</td><td>P2 风险</td><td>设置 / 关于弹窗显示 v1.0.2，但构建配置仍为 1.0.1+2</td><td>客户端</td><td>待同步</td></tr>
          <tr><td>详情页缺少 Edit note 入口</td><td>P0 缺陷</td><td>编辑页（11）不可达，编辑能力无法验收</td><td>设计 / 产品</td><td>待补设计</td></tr>
          <tr><td>排序入口未在原型体现</td><td>P0 缺陷</td><td>无法打开 Sort options（07）</td><td>设计</td><td>待补设计</td></tr>
          <tr><td>27 搜索空态底部导航选中 Home</td><td>P1 缺陷</td><td>与“搜索属于 Mine”冲突，易误导</td><td>设计 / 客户端</td><td>待修正</td></tr>
          <tr><td>25 MB 文案与 base64 实际上限不一致</td><td>P0 风险</td><td>用户在 18.7–25 MB 之间会被拒绝但提示不符</td><td>客户端 / 后端</td><td>待统一</td></tr>
          <tr><td>额度“today”与 24h 滚动不一致</td><td>P1 风险</td><td>用户理解的刷新时间与实际不符</td><td>后端 / 产品</td><td>待确认</td></tr>
          <tr><td>发言人分离质量</td><td>依赖</td><td>影响转写可读性与改名功能价值</td><td>AI 研发</td><td>需验证</td></tr>
          <tr><td>繁体中文覆盖度</td><td>风险</td><td>出现简繁混排或英文回退</td><td>本地化 / 客户端</td><td>待补齐</td></tr>
          <tr><td>无音频转写缺少说明</td><td>P2 体验</td><td>用户不知道为何不能播放</td><td>设计</td><td>建议补充</td></tr>
          <tr><td>协议与隐私正式文本</td><td>风险</td><td>发布审核与合规</td><td>法务 / 运营</td><td>待替换</td></tr>
          <tr><td>Android / iOS 权限与分享差异</td><td>风险</td><td>权限页、导出、录音中断行为不同</td><td>客户端</td><td>需真机回归</td></tr>
        </tbody></table></div>
      </div>`},
    {id:'release',title:'发布与验收清单',html:`
      <div class="appendix"><h2>发布与验收清单</h2>
        <div class="grid-2">
          <div class="metric"><b>发布范围</b><strong>Android 优先，iOS 同步验收</strong><span>Android API 24+；iOS 完成真机回归后发布</span></div>
          <div class="metric"><b>视觉基准</b><strong>27 个界面状态</strong><span>以本地原型 ?v=9 为准，逐页对照本文</span></div>
        </div>
        <h4>主流程回归</h4>
        <ul class="quick-list">
          <li>冷启动 → Home → Add note → 录音 → 处理 → 详情 → 转写 → 改名 → 返回。</li>
          <li>Home → Add note → 音频文件 → 处理 → 详情 → 更多 → 导出 PDF / Word → 复制 Markdown。</li>
          <li>Mine → 搜索 → 筛选 → 排序 → 无结果 → 清空 → 打开详情 → 删除 → 返回列表。</li>
          <li>Home / Mine 切换 → 进入设置 → 切换语言 → 返回 → 检查各页面无截断。</li>
          <li>设置 → 反馈 → 填写 → 添加 3 张截图 → 提交成功 / 失败重试。</li>
        </ul>
        <h4>异常与边界</h4>
        <ul class="quick-list">
          <li>麦克风拒绝、永久拒绝、从系统设置授权返回。</li>
          <li>录音 &lt; 1 s、录音中断、丢弃确认、继续录音。</li>
          <li>文件 = 25 MB、&gt; 25 MB、损坏文件、不支持编码。</li>
          <li>AI 超时、保存失败、重试幂等、额度归还。</li>
          <li>无音频笔记、转写为空、发言人重名、标题为空。</li>
          <li>删除取消、删除成功、导出失败、复制成功。</li>
          <li>4 种语言、系统字体放大、减少动态效果、TalkBack / VoiceOver。</li>
        </ul>
        <h4>发布门槛</h4>
        <div class="table-wrap"><table><thead><tr><th>检查项</th><th>标准</th><th>结论</th></tr></thead><tbody>
          <tr><td>视觉走查</td><td>27 个界面与原型一致，色值 / 圆角 / 字号无偏差</td><td>待执行</td></tr>
          <tr><td>交互走查</td><td>本文所有“验收条件”通过</td><td>待执行</td></tr>
          <tr><td>异常覆盖</td><td>全局状态矩阵逐项通过</td><td>待执行</td></tr>
          <tr><td>性能</td><td>NFR-001 / 002 达标</td><td>待执行</td></tr>
          <tr><td>合规</td><td>隐私政策、服务条款完成法务审核</td><td>待执行</td></tr>
          <tr><td>已知问题</td><td>P0 问题为 0；P1 有明确规避方案</td><td>待执行</td></tr>
        </tbody></table></div>
        <div class="note risk"><b>发布前必须解决：</b>详情编辑入口、排序入口、搜索空态 Tab 选中项、25 MB 与真实上限不一致、额度重置口径。以上五项会直接影响用户完成主流程或产生投诉。</div>
      </div>`}
  ]
};




