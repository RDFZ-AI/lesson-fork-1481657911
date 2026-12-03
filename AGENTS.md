<!-- RDFZ lesson integration -->
# 实际接入方式

保留 shared 模式，使用现有 Vite 多入口构建与 Node 模型服务。根目录 index.html、game-friction.html、game-coulomb.html 引用 JSX，src 内 HTML 是页面片段，均不是免构建成品；仓库未提交 dist 成品。

package.json 的 build 先由 Vite 生成 dist/public，再由 scripts/package.mjs 将服务入口和官方 SDK 复制至 dist/server。SDK 原件由平台提供，本次不重写。服务入口为 dist/server/index.mjs，依赖同目录 runtime.cjs；二者仅使用 Node 内置运行依赖。保留 dist/public 与 dist/server 同级布局，运行工作目录为 dist，使 SDK 能读取 public。健康检查为 /api/health，在身份、模型和数据初始化之前返回就绪状态。

Vite 优先读取 NEXT_PUBLIC_BASE_PATH，并补齐资源基址末尾斜杠。首页两个内联关卡链接已使用编译基址解析，因此首页 URL 没有尾斜杠时也指向当前课件目录。摩擦页原有 index.html 返回链接保持不变；库仑入口补充同样的返回链接，均按具体子页文件所在目录解析。没有教师界面，不新增教师功能。

库仑原脚本使用 document.body.insertBefore 插入时代页面，但 React 将 pgTor 放在挂载容器内。src/game-coulomb.jsx 在导入完整原脚本后，仅将四类插入操作的接收节点替换为 pgTor 的实际父节点，保留时代数据、执行顺序、页面生成及事件绑定。

# 登录与身份

src/mount.jsx 随三个真实入口打包，提供 window.GEWUIdentity.requestLogin()。未来业务仅在用户主动操作中调用，例如点击处理函数内执行 window.GEWUIdentity.requestLogin()。该函数在当前 frameElement 派发 rdfz:lesson-identity；加载、刷新、进度保存和身份快照处理均不调用它。

window.GEWUIdentity.getStudent() 返回最近一次服务端确认身份的副本；await window.GEWUIdentity.confirmIdentity() 可重新确认身份，匿名或失败返回 null。服务端会话是编译基址下的 api/session，读取每个请求自己的 context.student。宿主消息仅触发重新确认，不能作为业务授权凭据。

message 监听先于初始会话读取安装，同时检查 event.source 和同源 event.origin，按身份字段值去重。首次快照重新读取会话；切换学生、班级、分组或退出时清空内存身份，取消旧会话和模型请求，并通过代次检查丢弃旧响应，不刷新 iframe。重复快照不重置页面。

页面初始化和普通事件绑定不等待会话。库仑已有 AI.ask 由统一请求拦截检查身份：匿名时仅本次用户发起的模型操作派发登录事件并停止模型网络请求，页面继续使用已有离线反馈。关闭登录框不影响实验与导航；身份确认后由用户再次操作。收到快照或服务端拒绝请求不会再次弹窗。

gewu-progress 保持原浏览器本机进度，不按平台学生重新归属，未同步到班级。报告仍在浏览器生成下载。服务当前没有业务文件、附件或进度存储。未来新增按身份提交业务时，必须由服务端逐请求检查 context.student、context.teacher 和权限；确认身份后使用 context.dataScope.dataRoot 隔离存储、文件和缓存，不能信任浏览器快照或缓存请求身份。

# 模型

实际调用在 src/game-coulomb.js 的 AI.ask，两处教学操作共用该函数，经 api/feedback 转到 server/index.mjs。服务端要求本次请求具有学生身份与 dataScope，调用 runtimeServices.chatCompletion，保留 system/user 提示词、非流式响应及失败时的离线反馈。输入使用 messages、maxTokens、timeoutMs、signal，读取结果 content。调用示例：await runtimeServices.chatCompletion({ messages: [{ role: 'user', content: '问题' }], maxTokens: 1200, timeoutMs: 15000, signal: request.signal })。不缓存 runtimeServices，不用于后台任务。摩擦起电关保留规则反馈。

README 中的旧供应商配置和普通独立启动说明不代表本次宿主服务接入；本次使用官方 SDK、宿主模型及上述构建布局。

# 检查边界

仅只读检查文件列表、入口依赖、实际构建及打包源码、导航、会话与消息监听、本机存储和模型路由。未安装依赖、执行仓库脚本、构建或进行浏览器测试。匿名加载、关闭登录框、主动登录、重复快照和身份切换仅按源码核对；部署后仍需浏览器验收。未将源码推演描述为运行测试通过。
