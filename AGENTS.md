<!-- RDFZ lesson integration -->
# 实际接入方式

保留 shared 模式，使用现有 Vite 多入口构建及 Node 服务。根目录三个 HTML 引用 JSX，不能直接免构建发布；src 内 HTML 是页面片段，也不是独立成品。build 脚本先生成 dist/public，再由 scripts/package.mjs 复制服务入口及平台提供的 SDK 到 dist/server。SDK 原件由平台注入，不在本次改动中重写。服务使用官方 startLessonApplication；静态文件由 SDK 从运行工作目录的 public 提供。发布运行布局须保留 dist 下 public 与 server 的同级关系。

Vite 基址优先读取 NEXT_PUBLIC_BASE_PATH，并补齐末尾斜杠。首页、摩擦起电及库仑关保留原有相对导航；模型和会话地址使用编译基址，因此从实际 HTML 入口或无末尾斜杠的课件地址打开时均指向当前挂载根。教师界面、数据库、附件与服务端进度存储原本不存在，本次不新增。

# 登录与身份

src/mount.jsx 随全部真实入口打包，提供 window.GEWUIdentity.requestLogin()。仅在用户主动操作中调用，例如按钮的点击处理函数内执行 window.GEWUIdentity.requestLogin()；函数在当前 frameElement 派发 rdfz:lesson-identity。不要在加载、进度保存、会话读取或身份消息处理时调用。

window.GEWUIdentity.getStudent() 返回最近一次服务端确认身份的副本；await window.GEWUIdentity.confirmIdentity() 可重新确认，失败或匿名时返回 null。服务端会话地址为构建基址下的 api/session，读取请求自己的 context.student。宿主消息只触发重新确认，不作为授权凭据。message 监听先于初始请求安装，校验来源及同源，按快照字段值去重。首次快照同步会话；切换学生、班级、分组或退出会清空内存身份、取消旧会话与模型请求，并丢弃迟到响应，不刷新 iframe。

普通页面初始化和事件绑定不等待身份。库仑关原有 AI.ask 通过统一请求拦截检查会话；匿名时仅该次模型请求触发一次主动登录事件并停止网络请求，原页面继续使用离线反馈。关闭登录框不影响实验或导航；身份确认后用户可再次操作获取模型点评。收到快照或服务端拒绝请求均不会再次弹窗。

gewu-progress 继续是原浏览器本机进度，不按平台学生重新归属，也未同步到班级。报告仍由浏览器生成下载。当前服务没有业务数据文件读写；未来新增按身份提交、文件或缓存业务时，必须由服务端逐请求校验 context.student、context.teacher 和权限，并在确认后使用 context.dataScope.dataRoot 隔离存储，不能信任浏览器快照。

# 模型

唯一实际模型调用为 src/game-coulomb.js 的 AI.ask，经 api/feedback 转到 server/index.mjs。服务端要求当前请求具有学生身份与 dataScope，然后调用 runtimeServices.chatCompletion，保留页面发送的 system/user 提示词、非流式响应和错误时的离线反馈。输入使用 messages、maxTokens、timeoutMs、signal，结果读取 content。示例：await runtimeServices.chatCompletion({ messages: [{ role: 'user', content: '问题' }], maxTokens: 1200, timeoutMs: 15000, signal: request.signal })。原供应商环境变量不再使用。摩擦起电关原本使用规则反馈，保持不变。

# 检查边界

健康检查 api/health 在身份和模型处理前返回就绪状态，不初始化业务数据。已静态检查入口、构建脚本、页面导航、资源引用、本机存储及模型调用；未安装依赖、执行构建或运行浏览器测试。匿名首次加载、关闭登录框、主动登录、重复快照及身份切换的行为依据源码核对，仍需部署后进行浏览器验收。
