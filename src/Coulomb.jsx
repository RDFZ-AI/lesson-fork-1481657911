import React from 'react';
import anime from 'animejs';
import { mount } from './mount.jsx';
import { review } from './review.js';
import './Coulomb.css';

function Coulomb() {
  return <>
    <a className="back" href="index.html">← 返回发现之路</a>

    {/* 1 封面 */}
    <section className="page show" data-p="1">
      <div className="inner">
        <div className="tag">电 · 04 · 初高中</div>
        <h1><b>库仑定律</b></h1>
        <p style={{ color: 'var(--sub)', marginTop: '14px' }}>从公元前 600 年的琥珀，到 1785 年的扭秤。五个时代，每站四步：<b>看时代 → 亮出你的解释 → 设计你的检验 → 翻开历史对答案</b>。</p>
        <p style={{ color: 'var(--sub)' }}>在线点评可用时，每一步回应你的是一位"只属于那个时代"的同行——他不知道未来，只会用当年的知识追问你。</p>
        <p className="muted">离线时，你仍会收到对应时代的追问和实验反馈。</p>
      </div>
    </section>

    {/* 2 现象 */}
    <section className="page" data-p="2">
      <div className="inner">
        <div className="tag">现象 · 一切的起点</div>
        <h2>吸引，又排斥</h2>
        <canvas id="phea" width="720" height="300"></canvas>
        <p style={{ marginTop: '16px' }}>带电棒靠近悬挂的软木球，球被<b>吸引</b>过来；可一旦碰上，球立刻<b>弹开</b>，再不肯回来。</p>
        <p>这两个动作，会不会是<b>同一种力</b>的两副面孔？带着这个问题，回到公元前 600 年。</p>
      </div>
    </section>

    {/* 3 提问 */}
    <section className="page" data-p="3">
      <div className="inner">
        <div className="tag">提问</div>
        <h2>出发前，留下你的问题</h2>
        <p>只写一个你现在最想问的问题。它会陪着你走完整个旅程，最后进你的实验报告。</p>
        <textarea id="cq" placeholder="写下你的问题……"></textarea>
        <div className="center"><button className="btn" id="cqBtn">说出我的问题</button></div>
        <div className="reply" id="cqRe"></div>
      </div>
    </section>

    <div id="eraPages"></div>

    {/* 扭秤 */}
    <section className="page" id="pgTor">
      <div className="inner">
        <div className="tag">亲手测量 · 1785</div>
        <h2>库仑的扭秤</h2>
        <p>器材全部给到你：<b>细悬丝、带刻度圆盘、可充电的金属针与双球、一个带电球 C、记录按钮</b>。怎么用，由你决定。</p>
        <canvas id="tor" width="720" height="340"></canvas>
        <div className="ctrl">
          <label>C 球距离 <input type="range" id="rSlider" min="14" max="70" defaultValue="50" step="1" /> <span className="readout">r = <b id="rVal" style={{ fontSize: '14px' }}>50</b> 格</span></label>
          <label>C 球电量 <input type="range" id="qSlider" min="0" max="10" defaultValue="5" step="1" /> <span className="readout">q = <b id="qVal" style={{ fontSize: '14px' }}>5</b></span></label>
        </div>
        <div className="ctrl">
          <button className="btn ghost mini" id="chargeBtn">🧶 用毛皮摩擦金属针</button>
          <button className="btn ghost mini" id="recBtn">📋 记录一组数据</button>
          <button className="btn ghost mini" id="clrBtn">清空数据</button>
          <span className="readout" style={{ marginLeft: 'auto' }}>测得的斥力 F = <b id="fVal">0</b> 格</span>
        </div>
        <table id="dataTable" style={{ display: 'none' }}><tbody>
          <tr><th>#</th><th>距离 r（格）</th><th>C 球电量 q</th><th>斥力 F（格）</th></tr>
        </tbody></table>
        <div className="hintbox" id="hintBox"></div>
        <div className="center"><button className="btn mini ghost" id="hintBtn">我需要提示（共 3 条，用完即止）</button></div>
      </div>
    </section>

    {/* 归纳一 */}
    <section className="page" id="pgGraph">
      <div className="inner">
        <div className="tag">归纳 · 一</div>
        <h2>数据会说话</h2>
        <p>蓝点是 F 随 r 的变化；橙点是同一个 F 画在 1/r² 的横轴上。</p>
        <canvas id="graph" width="720" height="320"></canvas>
        <p style={{ marginTop: '16px' }}><b>用你自己的话回答：F 和 r 之间是什么关系？</b></p>
        <textarea id="g1" placeholder="例如：当 r 变成原来的 2 倍时，F ……"></textarea>
        <div className="center"><button className="btn" id="g1Btn">提交结论</button></div>
        <div className="reply" id="g1Re"></div>
        <div className="hintbox" id="g1Hint"></div>
        <div className="center"><button className="btn mini ghost" id="g1HintBtn">想不出来？接受一条提示</button></div>
      </div>
    </section>

    {/* 归纳二 */}
    <section className="page" id="pgQ">
      <div className="inner">
        <div className="tag">归纳 · 二</div>
        <h2>电量呢？</h2>
        <p>距离固定 r = 40 格，两边电量都可调。摆弄它，然后回答：F 和 q₁、q₂ 是什么关系？</p>
        <canvas id="qsim" width="720" height="240"></canvas>
        <div className="ctrl">
          <label>针上电量 q₁ <input type="range" id="q1s" min="1" max="10" defaultValue="5" /> <b id="q1v" style={{ fontSize: '14px' }}>5</b></label>
          <label>C 球电量 q₂ <input type="range" id="q2s" min="1" max="10" defaultValue="5" /> <b id="q2v" style={{ fontSize: '14px' }}>5</b></label>
          <span className="readout">F = <b id="qF">?</b> 格</span>
        </div>
        <p style={{ marginTop: '16px' }}><b>你的结论：</b></p>
        <textarea id="g2" placeholder="F 和 q₁、q₂ 的关系是……"></textarea>
        <div className="center"><button className="btn" id="g2Btn">提交结论</button></div>
        <div className="reply" id="g2Re"></div>
      </div>
    </section>

    {/* 公式 */}
    <section className="page" id="pgForm">
      <div className="inner">
        <div className="tag">公式</div>
        <h2>185 年，收束成一行字</h2>
        <div className="formula">F = k ·
          <span className="frac"><span className="top">q₁ · q₂</span><span>r²</span></span>
        </div>
        <p>静电力与<b>电量乘积成正比</b>，与<b>距离平方成反比</b>——库仑定律。k ≈ 9×10⁹ N·m²/C²，电量的单位就叫<b>库仑（C）</b>。</p>
        <p className="muted">适用条件：真空中的点电荷——带电体大小远小于距离时才能看作"点"。</p>
        <p>回看你五站的解释与检验设计：哪一个瞬间，你觉得"要是我活在当年，也会这么想"？</p>
      </div>
    </section>

    {/* 史料剧场 */}
    <section className="page" id="pgTh">
      <div className="inner">
        <div className="tag">回看历史</div>
        <h2>平方反比，差点与你擦肩而过</h2>
        <div style={{ position: 'relative' }}>
          <canvas id="thc" width="720" height="300"></canvas>
          <div id="thSub"></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
          <div className="dots" id="dots" style={{ display: 'flex', gap: '6px' }}><i style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#3056d3' }}></i><i style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#e7e7e9' }}></i><i style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#e7e7e9' }}></i></div>
          <div>
            <button className="btn ghost mini" id="thReplay">↺ 重播本幕</button>
            <button className="btn ghost mini" id="thNext">下一幕 →</button>
          </div>
        </div>
        <div id="thEnd" style={{ display: 'none', marginTop: '18px' }}>
          <p><b>值得回味的一笔：</b>卡文迪许的实验比库仑更早、精度更高，但他从不发表。直到 1879 年麦克斯韦整理遗稿，世人才知道。科学不仅要做出来，还要说出来。</p>
        </div>
      </div>
    </section>

    {/* 来源 */}
    <section className="page" id="pgSrc">
      <div className="inner">
        <div className="tag">来源</div>
        <h2>本关知识点的出处</h2>
        <div className="src"><div className="t">① 泰勒斯琥珀记载、吉尔伯特《论磁》与验电器、"electricus"命名</div>
          <div className="d">亚里士多德《论灵魂》（转述泰勒斯）；W. Gilbert, De Magnete, 1600；郭奕玲、沈慧君《物理学史》（第 2 版），清华大学出版社，2005。</div></div>
        <div className="src"><div className="t">② 杜菲"两种电"（1733）、莱顿瓶（1745-46）、诺莱 180 修士实验（1746）与"射流说"、富兰克林"单流体"</div>
          <div className="d">C. F. du Fay, 皇家科学院备忘录, 1733；B. Franklin, Experiments and Observations on Electricity, 1751；J. L. Heilbron, Electricity in the 17th and 18th Centuries, 1979。</div></div>
        <div className="src"><div className="t">③ 富兰克林杯中观察（1755）、普里斯特利猜想（1767）</div>
          <div className="d">J. Priestley, The History and Present State of Electricity, 伦敦, 1767。</div></div>
        <div className="src"><div className="t">④ 罗比逊 1/r^2.06 测量（1769）与卡文迪许同心球实验（约 1772，未发表）</div>
          <div className="d">J. Robison（1801 年《大英百科全书》补编）；J. C. Maxwell（编）, The Electrical Researches of Henry Cavendish, 剑桥, 1879。</div></div>
        <div className="src"><div className="t">⑤ 库仑扭秤原始数据（距离 36:18:9 与扭角 36°:18°:9°）、漏电处理、电摆法</div>
          <div className="d">C. A. de Coulomb, Premier & Second Mémoire sur l'Électricité, 科学院院刊, 1785；Feynman《物理学讲义》卷二第 5 章；人教社《物理》必修第三册。</div></div>
      </div>
    </section>

    {/* 报告 */}
    <section className="page" id="pgRep">
      <div className="inner">
        <div className="tag">实验报告</div>
        <h2>你的实验报告</h2>
        <p>系统已汇总你的提问、五次解释、五次检验设计与数据。补上"结论与反思"即可导出。</p>
        <textarea id="concl" placeholder="结论与反思：对照库仑当年的做法，你差的是仪器、时间，还是运气？"></textarea>
        <div className="center"><button className="btn" id="genBtn">生成报告</button></div>
        <div id="reportOut"></div>
        <div className="center" style={{ marginTop: '14px' }}>
          <button className="btn ghost" id="copyBtn" style={{ display: 'none' }}>📋 复制报告</button>
          <button className="btn ghost" id="dlBtn" style={{ display: 'none' }}>⬇ 下载 .txt</button>
        </div>
      </div>
    </section>

    <div className="pagenav">
      <button id="prevB">← 上一页</button>
      <span id="pnum"></span>
      <button id="nextB" className="primary">下一页 →</button>
    </div>
  </>;
}

mount(<Coulomb />);

/* ================= 基础 ================= */
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const EASE=t=>1-Math.pow(1-t,3);
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}

/* ================= AI 模块 ================= */
/* ================= 时代数据 ================= */
const STAGES=[
 {y:'前600 → 1600',p:'米利都 · 伦敦',dark:false,
  eraIntro:'<p>公元前 600 年前后，米利都的<b>泰勒斯</b>注意到：摩擦过的琥珀能吸起草屑。亚里士多德在《论灵魂》里记了一笔——"泰勒斯认为琥珀有灵魂。"这句话一睡就是<b>近两千年</b>，中间只有零星几句补充。</p><p><b>直到 1600 年</b>，伦敦皇家医学院医生<b>威廉·吉尔伯特</b>出版《论磁》（De Magnete）：他造出验电器 versorium——一根能在支点上自由转动的细针，让"有没有电"第一次变成看得见的针偏转；他把能起电的材料列成清单，还造出 electricus（琥珀般的）一词——"电"的名字由此诞生。他严格区分电与磁：磁不用摩擦、只吸铁；电要摩擦、什么都吸。但他也断言：<b>电与磁本质无关。</b>这条界线将站立 220 年。</p>',
  recall:'摩擦过的琥珀吸引草屑；碰过的轻物又被推开。',
  decQ:'如果活在 1600 年，你会怎么解释"琥珀吸草屑"？',
  opts:[
   {label:'琥珀里有灵魂，或某种生命的力量',who:'泰勒斯以来的古老解释，此刻仍无人公开质疑',
    comp:'灵魂说古老而安全。可我想追问：为什么只有摩擦过的琥珀才这样？不摩擦时，它的"灵魂"去了哪里？玻璃擦一擦也有同样的本领——玻璃也有灵魂吗？如果每个追问都答不上来，也许我们该给它找一双能看见的手，而不是换一个更华丽的说法。'},
   {label:'电是一种类似磁的力——但电是电，磁是磁，两者无关',who:'吉尔伯特本人或许会同意',
    comp:'说"类似磁"可以，但我要补一句刺人的：既然类似磁，为什么磁只吸铁，电却什么都吸？为什么磁不用摩擦，电非要摩擦不可？相似是个开始——可你不能停在开始。'},
   {label:'有看不见的"东西"从带电体里流出来，推着纸屑靠近',who:'一个粗糙但机械的念头',
    comp:'有东西流出来——那么它从哪里来？摩擦之后存放在哪里？为什么纸屑吸住之后不掉？这些追问眼下没人答得上。不过话说回来，它们是能被追问的问题——光是这一点，就比"灵魂"值钱。'}
  ],
  match:[[/灵魂|生命|活力|精怪/,0],[/磁|类似|另一种力/,1],[/流出|流|射|看不见|推/,2]],
  testQ:'你要怎么检验自己的解释？',
  methods:[
   ['device','像吉尔伯特那样造一件仪器，让"有没有电"变成看得见的针偏转'],
   ['list','把能起电的材料一样样试过去，列一张清单'],
   ['letter','把解释写下来寄给同行，看谁挑得出毛病']],
  testRes:{
   device:'验电器的细针是个绝妙的主意——摩擦后靠近，针偏了，看不见的东西第一次有了影子。从此"有没有电"不再靠嘴争论。',
   list:'清单会告诉你：能起电的远不止琥珀——玻璃、火漆、丝、宝石、硫磺都行。例外和共性都会从清单里自己冒出来。',
   letter:'通信要等几个月才有回音，你可能收到一封反驳信加三封问路信。不过，想法确实就是这样传播的。'},
  history:'<p>吉尔伯特实际做的事，比你想象的更系统：<b>① 验电器</b>把"有没有电"变成可见的针偏转；<b>② 材料清单</b>——玻璃、火漆、丝、宝石、硫磺逐一被点名；<b>③ 命名 electricus</b>，"电"从此有自己的名字；<b>④ 划界</b>：电与磁本质不同——磁不摩擦、只吸铁，电要摩擦、吸一切轻物。</p><p>这条界线再站 220 年，直到 1820 年奥斯特在一次课堂演示里看见磁针被电流偏转。</p>',
  cmp:[['你的解释','历史上的答案'],['（原话已存入报告）','灵魂说：统治 2200 年，推进为零'],['——','吉尔伯特 1600：仪器 + 清单 + 命名'],['——','遗留问题：电与磁真的无关吗？（1820 年见分晓）']]},
 {y:'1733–1752',p:'巴黎 · 波士顿',dark:false,
  eraIntro:'<p><b>1733 年</b>，皇家科学院的<b>杜菲</b>用金箔发现：电分两种——摩擦玻璃棒得到"玻璃电"，摩擦树脂得到"树脂电"，同类相斥、异类相吸。</p><p><b>1745 年</b>，莱顿的<b>马森布罗克</b>造出莱顿瓶——第一件能储电的容器，电第一次能被"存起来"（他形容自己"甘愿被 entirety 王国杀死也不愿再来一次"的电击体验）。<b>1746 年</b>，<b>诺莱神父</b>让 180 名修士手拉手站成约 900 英尺的长链，接通莱顿瓶的一瞬全员同时跳起——表演轰动欧洲，也把他的"射流说"推上主流：带电体流出看不见的物质流，两股射流对冲或互推，解释吸引与排斥。</p><p>与此同时，波士顿的<b>富兰克林</b>提出针锋相对的"单流体"说：只有一种电，摩擦是转移，他还发明了"正电 / 负电"的记号。</p>',
  recall:'玻璃电排斥玻璃电、吸引树脂电——吸引与排斥总是一同出现。',
  decQ:'吸引与排斥同时存在。你的解释是什么？',
  opts:[
   {label:'只有一种电：摩擦时它从一个物体转移到另一个。多余的与不足的互相吸引',who:'一个还没有人提出的方向',
    comp:'"转移"——这个词有意思。可是电往哪个方向流？从玻璃流向丝绸，还是从丝绸流向玻璃？你得定一个方向，否则整个说法悬在半空。定得出，它就比"两种电"多说了半句；定不出，它就还只是漂亮。'},
   {label:'电有两种："玻璃电"与"树脂电"，同类相斥、异类相吸',who:'夏尔·杜菲（此刻正在巴黎做这些实验）',
    comp:'玻璃电与树脂电——正是我案头的结果。不过你也该替我问一句："两种"从何而来？为什么摩擦总产生一对、而不是单独一种？……这些问题我先记在本子上。眼下，能用一个说法排布全部现象，已经不容易。'},
   {label:'是物体里流出的看不见的"射流"在对冲或互推',who:'诺莱神父的学说（巴黎的主流）',
    comp:'这正是我向科学院报告的图景——两股射流，对冲则斥，互推则吸，吸引排斥一并解决。你要质疑它？可以。但请先回答：不用射流，你拿什么解释"180 个人同时跳起"？'}
  ],
  match:[[/一种|转移|单/,0],[/两种|两|玻璃|树脂|异类|同类/,1],[/射流|流出|流|物|推/,2]],
  testQ:'你要怎么检验？',
  methods:[
   ['jar','用莱顿瓶把电"存"起来，看存放与转移时会发生什么'],
   ['chain','复现 180 人长链实验，看哪种学说真能"预言"结果'],
   ['tally','把两种解释写成两栏清单：各能解释什么、解释不了什么']],
  testRes:{
   jar:'莱顿瓶会把事情推向极端：存的电足够多时，谁碰谁知道。转移、储存、释放——单流体、双流体、射流说都要在这台机器面前重新自报家门。',
   chain:'180 人同时跳起的那一瞬，三种学说都宣称自己预言了它。要看清谁真的"预言"了，得看它能算出什么<b>新</b>东西，而不是回头解释旧东西。',
   tally:'两栏清单是理性的做法。但小心："能解释"一栏填得越满，越要检查有没有填了不该填的——什么都解释得通的理论，往往什么都没解释。'},
  history:'<p>实际发生的事：① 杜菲的"两种电"与富兰克林的"单流体"隔洋争了上百年，最后的裁决是<b>各对一半</b>——今天"正/负电荷"的语言继承富兰克林，"两种电荷"的日常说法继承杜菲；② 富兰克林把转移方向猜反了——他定义的"电流方向"至今印在电路图上；③ 诺莱的射流说在定量问题（距离变远，力怎么变）面前哑火，被逐渐淘汰。</p>',
  cmp:[['你的解释','历史三阵营'],['（原话存入报告）','杜菲：两种电｜富兰克林：单流体｜诺莱：射流'],['——','富兰克林猜错电流方向：这个错误至今叫"电流方向"']]},
 {y:'1755',p:'费城',dark:false,
  eraIntro:'<p>1755 年，富兰克林在给伦敦朋友柯林逊的信里记了一件事：他把一只银质酒杯充上电，杯内用麻线吊着一条软木球——<b>球对电毫无反应</b>，哪怕贴着杯壁。他把杯子翻来覆去地试，球始终安静。富兰克林自己也没能给出像样的解释，只如实记在信里。这封信后来公开发表，传遍欧洲。</p>',
  recall:'带电金属杯内，吊着的软木球贴壁也毫无反应。',
  decQ:'杯内的软木球为什么毫无反应？',
  opts:[
   {label:'电力被杯壁挡住了，就像光被墙挡住',who:'最直觉的解释',
    comp:'挡住？可球是贴着杯壁吊进去的——贴壁处若还有力，它该动。它连贴壁都纹丝不动。注意：是恰好为零，不是"变小"。这么精确的事，不像巧合——巧合不会恰好。'},
   {label:'杯里的电跑光了',who:'——',
    comp:'可球进出的时候碰了壁，打出火花——电还在杯上，一分没少。"跑光"救不了这个现象。解释被现象否决，不丢人；我们每天的工作，就是让解释排队接受现象的检阅。'},
   {label:'如果电力像万有引力一样随距离平方衰减，带电壳内部的力恰好处处为零——这是数学',who:'一条还没人想到的推理',
    comp:'……你借了牛顿的壳定理。数学上我挑不出毛病：平方反比成立，壳内就该处处为零——软木球的沉默正好是证词。但年轻人，冷静：这如今是推理，不是测量。全欧洲没有一个数据站在你那边。你想让它从"漂亮"变成"可靠"，靠什么？'}
  ],
  match:[[/挡|挡住|遮|墙|屏障/,0],[/跑光|漏|消失|没了/,1],[/平方|反比|引力|抵消|为零|数学/,2]],
  testQ:'你想怎么查证？',
  methods:[
   ['shape','换不同形状的容器——深杯、浅盘、圆球——看球还灵不灵'],
   ['scan','把球从杯口一路降到杯底，逐点记录反应'],
   ['math','去查数学家那里，有没有"壳内为零"这类现成的结论']],
  testRes:{
   shape:'形状的线索很有价值：如果只有杯子特殊，那是杯子的故事；如果所有容器都这样，那就是"电"的故事。',
   scan:'逐点记录是好习惯——"哪里都不动"和"有的地方动有的地方不动"，是两个完全不同的结论。',
   math:'对，去翻牛顿。引力有一条现成的数学性质：均匀球壳内部，引力恰好处处为零。前提只有一条——力随距离的平方反比。'},
  history:'<p>实际发生的事：这封信传到英国，<b>1767 年普里斯特利</b>在《电的历史与现状》里做出了十八世纪电学最漂亮的一步推理——如果电力与引力一样遵循平方反比，壳内为零就不再是巧合而是必然。他据此写下猜想：<b>电的力遵循平方反比。</b></p><p>但请记住他的处境：全欧洲没有一个数据支持它。这只是一个推理——要变成定律，还差一场真正的测量。</p>',
  cmp:[['你的查证方式','历史对应'],['换容器 / 逐点记录','富兰克林式的实验细节派'],['去翻数学','普里斯特利（1767）：由壳定理推出平方反比猜想']]},
 {y:'1767 → 1785',p:'全欧洲',dark:false,
  eraIntro:'<p>普里斯特利的猜想发出后，响应者寥寥——因为<b>没人拿得出数据</b>。十多年间只发生了三件相关的事：</p><p><b>1769 年</b>，苏格兰的<b>约翰·罗比逊</b>用一套旋转杠杆装置测出力约随 1/r 的 2.06 次方变化——非常接近平方反比，但结果直到 1801 年才刊于《大英百科全书》补编，错过了影响学界的时机。<b>约 1772 年</b>，深居简出的百万富翁<b>卡文迪许</b>做了同心球实验：外球壳带电后，内球上测不到任何电（偏差小于 1%）——这正是平方反比的预言。可这位怪癖的贵族把论文锁进抽屉，终生不发表，直到 1879 年麦克斯韦整理他的遗稿，世人才知道他早就赢了。</p>',
  recall:'普里斯特利猜想：电的力遵循平方反比。证据：零。',
  decQ:'你相信平方反比。要让全欧洲接受，你选择怎么做？',
  opts:[
   {label:'请最有权威的学者替我背书',who:'当时最常见的做法',
    comp:'我替你打听过了。诺莱正和富兰克林隔着大西洋论战，谁也不服谁——连他们自己阵营的事都统一不了。你要的"背书"，眼下是最稀缺的商品。'},
   {label:'写一篇雄辩的长文，把所有对手驳倒',who:'十八世纪期刊的主流文风',
    comp:'写吧，刊物缺稿。不过先提醒你：这类文章我们登了三十年，读者换了一茬又一茬，电学里"能用数字说话"的内容——一行都没增加。'},
   {label:'设计一个任何人重复做都会得到同样结果的实验',who:'亨利·卡文迪许（约 1772，同心球实验）',
    comp:'怪人卡文迪许——据说他做了同心球实验：外球壳带电，测内球。若你的平方反比成立，内球应测不出任何电。听说他测了，偏差不到百分之一。可是他把稿子锁进抽屉，谁也不给看。另外，1769 年罗比逊测出的是 2.06 次方而非 2.00——差的那一点从哪来，他没说。'}
  ],
  match:[[/权威|背书|大佬|名人/,0],[/文章|雄辩|驳|辩论|说服/,1],[/实验|测量|重复|检验|验证|数据/,2]],
  testQ:'补充：你的实验方案里，最关键的一步是什么？',
  methods:[
   ['zero','把仪器做到最灵敏，让"零结果"本身成为证据'],
   ['leak','先测出漏电等干扰的速率，把它们从结果里扣除'],
   ['publish','数据一出来立刻发表，寄给尽可能多的人']],
  testRes:{
   zero:'零结果实验最难做——你要证明"没有"，就得先排除"仪器不够灵"的怀疑。卡文迪许为此把静电计改良到当时的极限。',
   leak:'你已经预见到了罗比逊的坑：他测出的 2.06 次方里那多出来的 0.06，很可能就是漏电的指纹。系统误差平均不掉，只能单独测出来扣。',
   publish:'发表不是虚荣——卡文迪许赢了实验，输了历史；库仑晚了他十三年，却赢得了定律的名字。区别只在抽屉开没开。'},
  history:'<p>实际发生的事：三份证据，三种命运——<b>罗比逊</b>的数据正确但迟到 32 年；<b>卡文迪许</b>精度最高却沉睡 107 年；而 1785 年巴黎的军事工程师<b>库仑</b>，用扭秤完成测量并立刻呈报科学院。定律以他的名字命名。</p><p>科学不仅要做出来，还要说出来。</p>',
  cmp:[['你的选择','历史上的三份证据'],['——','罗比逊 1769：1/r^2.06（迟到 32 年）'],['——','卡文迪许 1772：偏差 <1%（沉睡 107 年）'],['——','库仑 1785：扭秤 + 立即发表（赢得命名）']]},
 {y:'1785',p:'巴黎',dark:true,
  eraIntro:'<p><b>查尔斯·库仑</b>，军事工程师出身，因研究磁针仪器获得过科学院奖项。1785 年，他把"扭转"的天才用在电上：细银丝下挂一根配平横针，针一端是带电小球；另一颗带电球 C 从刻度盘一侧靠近，斥力让银丝扭转——<b>转过多少度，力就是多少</b>。</p><p>他的原始数据至今可查：两球距离按 <b>36 : 18 : 9</b> 缩短时，所需扭角按 <b>36° : 18° : 9°</b> 变化——距离减半，力翻倍；距离减到四分之一，力变十六倍。<b>平方反比，第一次以数据的形式躺在纸上。</b></p>',
  recall:'扭秤已就位。但带电体在漏电，读数自己会漂。',
  decQ:'实验有一个致命麻烦：带电体在漏电，读数自己会变小。你怎么办？',
  opts:[
   {label:'不管它，多测几组取平均',who:'最省事的做法',
    comp:'先生，漏电恐怕不是掷骰子——它始终往一个方向偏。我们平均掉的是掷骰子的运气，平均不掉方向。每一组读数都比上一组小，这么平均出来的数，您自己心里踏实吗？'},
   {label:'读数在几秒内抢出来；再把漏电速度单独测出来，从结果里扣除',who:'麻烦，但干净',
    comp:'苦功。得先把漏电速度单独量出来，再从每个读数里扣——活儿多了一倍。不过这样得出的数，谁来做都是同一个结果。这种数，科学院会想听。'},
   {label:'换个大一点的球，信号强，读数稳',who:'听起来聪明的工程直觉',
    comp:'球一大，信号是强了——可"两个点之间的力"这个前提还站得住吗？球面上每个部分离得都不一样远。仪器响不响不重要，场景干不干净才重要。'}
  ],
  match:[[/平均|不管|忽略/,0],[/秒|抢|扣除|扣掉|修正|单独测/,1],[/大|强|稳/,2]],
  testQ:'补充你的处理方案：',
  methods:[
   ['rush','每组数据都在带电后几秒内抢出来'],
   ['deduct','单独测一条"漏电速率曲线"，从所有读数中扣除'],
   ['big','用极短距离反复测，让信号远大于漂移']],
  testRes:{
   rush:'抢时间是库仑真用过的招——距离越近力越大，几秒内读数的漂移相对越小。',
   deduct:'单独测漏电速率再扣除，是现代实验物理的标准动作。做了这步，你的数据在质疑者面前才有底气。',
   big:'小心：距离太近，两球不再像"点"，形状效应会混进来。干净比响亮重要。'},
  history:'<p>实际发生的事：库仑把扭秤测量（第一篇论文）与"电摆振荡法"（第二篇论文）交叉验证，1785 年两篇论文呈报法国皇家科学院——<b>F ∝ 1/r² 与 F ∝ q₁q₂ 成立</b>。电学的第一条定量定律诞生，这次它被发表了。为纪念他，电量的国际单位叫<b>库仑（C）</b>。</p><p>185 年的漫长接力，交出了它的终点——也是整个电学定量时代的起点。</p>',
  cmp:[['你的处理','库仑的实际做法'],['抢时间读数','正是库仑的招数之一'],['单独测漏电并扣除','他后来用电摆法交叉验证'],['——','两篇论文，1785 年，立即发表']]}
];

/* ================= 生成 20 个时代页面 ================= */
const STAGE_BASE=4;
const canvasMap={};
function buildStagePages(){
  STAGES.forEach((s,i)=>{
    const base=STAGE_BASE+i*4;
    // a 时代
    const a=document.createElement('section');a.className='page';a.dataset.p=base;
    a.innerHTML='<div class="inner"><div class="stepline">第 '+(i+1)+' 站 · 第 1 步 / 4 · 看时代</div>'+
      '<div class="era"><span class="y">'+s.y+'</span><span class="p">'+s.p+'</span></div>'+
      '<canvas id="cv'+i+'a" width="720" height="280"></canvas>'+
      '<div style="margin-top:16px">'+s.eraIntro+'</div>'+
      '<div class="center"><button class="btn" data-next="'+(base+1)+'">轮到你了 →</button></div></div>';
    $('eraPages').append(a);
    canvasMap['cv'+i+'a']=i;
    // b 解释
    const b=document.createElement('section');b.className='page';b.dataset.p=base+1;
    b.innerHTML='<div class="inner"><div class="stepline">第 '+(i+1)+' 站 · 第 2 步 / 4 · 你的解释</div>'+
      '<h2>'+s.decQ+'</h2><p class="muted">回到刚才的现象：'+s.recall+'</p>'+
      '<textarea id="exp'+i+'" placeholder="用你自己的话写下解释——它是错的也没关系，历史上的解释错得更离谱……"></textarea>'+
      '<div class="center"><button class="btn" id="expb'+i+'">说出我的解释</button>'+
      '<button class="btn ghost" id="expc'+i+'" style="display:none;margin-left:10px">记下这场讨论 → 检验它</button></div>'+
      '<div class="reply" id="expr'+i+'"></div></div>';
    $('eraPages').append(b);
    // c 检验
    const c=document.createElement('section');c.className='page';c.dataset.p=base+2;
    let mth='';s.methods.forEach((m,mi)=>{mth+='<div class="method" data-k="'+m[0]+'" data-i="'+i+'">'+String.fromCharCode(65+mi)+'. '+m[1]+'</div>';});
    c.innerHTML='<div class="inner"><div class="stepline">第 '+(i+1)+' 站 · 第 3 步 / 4 · 你的检验</div>'+
      '<h2>'+s.testQ+'</h2><p class="muted">方法没有高低，选你真的会去做的。也可以自己写。</p>'+
      '<div class="methods" id="mth'+i+'">'+mth+'</div>'+
      '<textarea id="tst'+i+'" placeholder="或者写下你自己的检验办法……"></textarea>'+
      '<div class="center"><button class="btn" id="tstb'+i+'">就这么办</button>'+
      '<button class="btn ghost" id="tstc'+i+'" style="display:none;margin-left:10px">检验完了 → 翻开历史</button></div>'+
      '<div class="reply" id="tstr'+i+'"></div></div>';
    $('eraPages').append(c);
    // d 史实
    const d=document.createElement('section');d.className='page';d.dataset.p=base+3;
    let cmp='';s.cmp.forEach(r=>{cmp+='<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>';});
    d.innerHTML='<div class="inner"><div class="stepline">第 '+(i+1)+' 站 · 第 4 步 / 4 · 历史对答案</div>'+
      '<h2>历史上实际发生了什么</h2>'+
      '<canvas id="cv'+i+'d" width="720" height="240"></canvas>'+
      '<div style="margin-top:16px">'+s.history+'</div>'+
      '<table class="cmp"><tr><th>你的足迹</th><th>历史</th></tr>'+cmp+'</table>'+
      '<div class="center"><button class="btn" data-next="'+(base+4)+'">'+(i<STAGES.length-1?'时间前进 → 下一站':'185 年走完了 → 去亲手测量')+'</button></div></div>';
    $('eraPages').append(d);
    canvasMap['cv'+i+'d']=i;
  });
  // 后续静态页编号
  const ids=[['pgTor',24],['pgGraph',25],['pgQ',26],['pgForm',27],['pgTh',28],['pgSrc',29],['pgRep',30]];
  ids.forEach(([id,p])=>{$(id).dataset.p=p;});
}
buildStagePages();
const NP=30;let cur=1;

/* ================= 翻页 ================= */
function go(n){
  cur=clamp(n,1,NP);
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('show',+p.dataset.p===cur));
  $('pnum').textContent=cur+' / '+NP;
  $('prevB').disabled=cur===1;$('nextB').disabled=cur===NP;
  anime({targets:'.page.show .inner',opacity:[0,1],translateY:[18,0],duration:450,easing:'easeOutQuad'});
  window.scrollTo({top:0});
  if(cur===24)drawTor();
  if(cur===25)drawGraph();
  if(cur===26)drawQ();
  if(cur===28)startTh();
}
$('prevB').onclick=()=>go(cur-1);
$('nextB').onclick=()=>go(cur+1);
const sess={question:'',log:[],g1:'',g2:'',expl:{}};

/* ================= 现象动画 ================= */
const ph=$('phea'),pc=ph.getContext('2d');
function drawPh(t){
  pc.clearRect(0,0,720,300);
  pc.fillStyle='#eef1fd';pc.fillRect(0,0,720,300);
  pc.strokeStyle='#e0e0e2';pc.beginPath();pc.moveTo(60,268);pc.lineTo(660,268);pc.stroke();
  pc.strokeStyle='#9a9ba1';pc.lineWidth=2;pc.beginPath();pc.moveTo(455,40);pc.lineTo(455,95);pc.stroke();pc.lineWidth=1;
  const seg=t<0.42?0:t<0.55?EASE((t-0.42)/0.13):t<0.66?1:1-EASE(clamp((t-0.66)/0.2,0,1));
  const bx=455-seg*95,by=118;
  pc.strokeStyle='#9a9ba1';pc.beginPath();pc.moveTo(455,95);pc.lineTo(bx,by);pc.stroke();
  pc.fillStyle='#d8c49a';pc.beginPath();pc.arc(bx,by,14,0,7);pc.fill();
  pc.fillStyle='#17181c';pc.beginPath();pc.arc(bx-4,by-3,2,0,7);pc.fill();
  const rx=t<0.42?EASE(t/0.42)*46:46;
  pc.fillStyle='#2c2e33';rr(pc,300-rx,104,78,15,7);pc.fill();
  pc.fillStyle='#55565c';rr(pc,300-rx+8,109,20,5,2);pc.fill();
  if(t>0.25&&t<0.42){pc.fillStyle='rgba(48,86,211,.6)';
    for(let i=0;i<4;i++){const a=Math.random()*7;pc.beginPath();pc.arc((300-rx+78+bx)/2,112+Math.sin(a)*12,1.8,0,7);pc.fill();}}
  if(t>=0.55&&t<0.72){pc.strokeStyle='rgba(181,71,59,.5)';pc.beginPath();pc.moveTo(bx+16,by);pc.lineTo(bx+60,by);pc.stroke();}
  pc.fillStyle='#8b8b90';pc.font='13px sans-serif';pc.textAlign='center';
  pc.fillText(t<0.42?'带电棒慢慢靠近……':t<0.55?'被吸引了……':t<0.66?'接触的瞬间！':'竟然被推开了，再也不肯回来',360,288);
}
(function phLoop(){drawPh((performance.now()/1000%3.2));requestAnimationFrame(phLoop);})();

/* ================= 时代场景（每站一个 draw(t,ctx)） ================= */
function scene1(t,c){
  c.clearRect(0,0,720,240);c.fillStyle='#f6f6f7';c.fillRect(0,0,720,240);
  c.strokeStyle='#dcdcdf';c.beginPath();c.moveTo(40,214);c.lineTo(680,214);c.stroke();
  c.strokeStyle='#c9ccd4';c.lineWidth=3;c.strokeRect(90,60,16,154);c.strokeRect(120,60,16,154);c.lineWidth=1;
  c.fillRect(82,50,62,10);c.fillRect(82,214,62,8);
  const rub=Math.sin(t*4)*14;
  c.fillStyle='#2a2b30';c.beginPath();c.arc(300,84,24,0,7);c.fill();
  c.beginPath();c.moveTo(274,112);c.quadraticCurveTo(300,104,326,112);c.lineTo(334,214);c.lineTo(266,214);c.closePath();c.fill();
  c.fillStyle='#b96e35';rr(c,352+rub,168,28,18,6);c.fill();
  c.fillStyle='#8d8d93';rr(c,330,186,80,11,3);c.fill();
  for(let i=0;i<5;i++){const fx=460+(i%3)*24,fy=200+Math.floor(i/3)*10,f2=EASE(clamp((t-0.3-i*0.06)%1.6,0,0.4)*2.5);
    c.strokeStyle='#7d8a5e';c.lineWidth=1.6;c.beginPath();c.moveTo(fx,fy-f2*16);c.lineTo(fx+4,fy-7-f2*16);c.stroke();c.lineWidth=1;}
  c.strokeStyle='#9a9ba1';c.beginPath();c.moveTo(560,54);c.lineTo(560,100);c.stroke();
  c.save();c.translate(560,100);c.rotate(Math.sin(t*1.2)*0.18);c.strokeStyle='#3056d3';c.beginPath();c.moveTo(0,0);c.lineTo(0,42);c.stroke();c.restore();
  c.fillStyle='#8b8b90';c.font='11px sans-serif';c.textAlign='center';
  c.fillText('琥珀与毛布',366,208);c.fillText('验电器',560,160);
}
function scene2(t,c){
  c.clearRect(0,0,720,240);c.fillStyle='#f6f6f7';c.fillRect(0,0,720,240);
  c.strokeStyle='#dcdcdf';c.beginPath();c.moveTo(40,214);c.lineTo(680,214);c.stroke();
  const sw=EASE(clamp(Math.sin(t*1.5)*0.5+0.5,0,1));
  [[300,-1],[460,1]].forEach(([hx,s],i)=>{
    c.strokeStyle='#9a9ba1';c.beginPath();c.moveTo(hx,36);c.lineTo(hx,96);c.stroke();
    const bx=hx+s*sw*34;
    c.beginPath();c.moveTo(hx,96);c.lineTo(bx,130);c.stroke();
    c.fillStyle=i?'#c9853a':'#b96e35';c.beginPath();c.arc(bx,137,11,0,7);c.fill();
  });
  c.fillStyle='#7fb3e0';rr(c,260,176,88,11,5);c.fill();
  c.fillStyle='#c96a3a';rr(c,390,176,88,11,5);c.fill();
  c.fillStyle='#8b8b90';c.font='11px sans-serif';c.textAlign='center';
  c.fillText('玻璃电：互斥',304,204);c.fillText('树脂电：相吸',434,204);
}
function scene3(t,c){
  c.clearRect(0,0,720,240);c.fillStyle='#f6f6f7';c.fillRect(0,0,720,240);
  c.strokeStyle='#8d8d93';c.lineWidth=4;
  c.beginPath();c.arc(360,120,90,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.moveTo(245,80);c.lineTo(245,148);c.moveTo(475,80);c.lineTo(475,148);c.stroke();c.lineWidth=1;
  c.strokeStyle='#9a9ba1';c.beginPath();c.moveTo(360,36);c.lineTo(360,110);c.stroke();
  c.fillStyle='#d8c49a';c.beginPath();c.arc(360,120,10,0,7);c.fill();
  const rx=EASE(clamp(t/0.35,0,1))*24;
  c.fillStyle='#2c2e33';rr(c,160-rx,96,52,11,5);c.fill();
  if(t>0.6&&Math.sin(t*22)>0){c.fillStyle='rgba(48,86,211,.65)';c.beginPath();c.arc(245,120,2.4,0,7);c.fill();}
  c.fillStyle='#8b8b90';c.font='11px sans-serif';c.textAlign='center';
  c.fillText('带电棒充电',190,150);c.fillText('软木球：纹丝不动',360,160);
}
function scene4(t,c){
  c.clearRect(0,0,720,240);c.fillStyle='#f6f6f7';c.fillRect(0,0,720,240);
  for(let i=0;i<4;i++){const x=140+i*130;
    c.fillStyle='#2a2b30';c.beginPath();c.arc(x,92,18,0,7);c.fill();
    c.beginPath();c.moveTo(x-22,116);c.lineTo(x+22,116);c.lineTo(x+16,200);c.lineTo(x-16,200);c.closePath();c.fill();
    const bob=Math.sin(t*2+i)*4;
    c.fillStyle='#fffdf6';rr(c,x+12,92+bob,38,24,3);c.fill();
    c.strokeStyle='#c9c9cd';c.strokeRect(x+12,92+bob,38,24);
  }
  c.fillStyle='#8b8b90';c.font='11px sans-serif';c.textAlign='center';
  c.fillText('科学院的争论：书信往来三十年',360,228);
}
function scene5(t,c){
  c.clearRect(0,0,720,240);c.fillStyle='#1c2027';c.fillRect(0,0,720,240);
  const cx=360,cy=126;
  c.strokeStyle='#4a5062';c.beginPath();c.moveTo(cx,20);c.lineTo(cx,cy);c.stroke();
  c.fillStyle='#3a4050';rr(c,cx-70,12,140,10,4);c.fill();
  c.strokeStyle='#3f4557';c.beginPath();c.arc(cx,cy,88,0,7);c.stroke();
  const ang=(0.35+0.05*Math.sin(t*3))*Math.PI/6;
  c.save();c.translate(cx,cy);c.rotate(ang);
  c.fillStyle='#e8eaf0';rr(c,-100,-3,200,7,3);c.fill();
  c.fillStyle='#c9853a';c.beginPath();c.arc(100,0,12,0,7);c.fill();c.beginPath();c.arc(-100,0,12,0,7);c.fill();c.restore();
  const cxp=cx+100+12+14+34;
  c.fillStyle='#c9853a';c.beginPath();c.arc(cxp,cy,10,0,7);c.fill();
  if(Math.sin(t*20)>0){c.fillStyle='#e8d48b';c.beginPath();c.arc((cx+100*Math.cos(ang)+cxp)/2,(cy+100*Math.sin(ang))/2,2.2,0,7);c.fill();}
  c.fillStyle='#9aa0ae';c.font='11px sans-serif';c.textAlign='center';c.fillText('库仑扭秤',cx,220);
}
const SCENES=[scene1,scene2,scene3,scene4,scene5];
(function stageLoop(){
  const t=performance.now()/1000;
  Object.entries(canvasMap).forEach(([cid,si])=>{
    const cv=document.getElementById(cid);
    if(cv&&cv.closest('.page')&&cv.closest('.page').classList.contains('show')){
      const ctx=cv.getContext('2d');
      cv.height=cv.height;SCENES[si](t%(Math.PI*8),ctx);
    }
  });
  requestAnimationFrame(stageLoop);
})();

/* ================= 第 2 步：解释（AI/离线） ================= */
const openers=['我听明白了——','有意思。','等一下，让我把这话想清楚。','姑且记下这一句：'];
function fallbackComp(i,v){
  const s=STAGES[i];
  let best=0,score=-1;
  s.match.forEach(([re,idx])=>{if(re.test(v)){const c=v.match(new RegExp(re.source,'g'));if(c&&c.length>score){score=c.length;best=idx;}}});
  return '<b>同行：</b>'+pick(openers)+'“'+esc(v.slice(0,40))+'”——'+s.opts[best].comp;
}
const pick=a=>a[Math.floor(Math.random()*a.length)];
STAGES.forEach((s,i)=>{
  $('expb'+i).onclick=()=>{
    const v=$('exp'+i).value.trim(),rep=$('expr'+i),cbtn=$('expc'+i);
    if(!v){rep.innerHTML='写一句就好——哪怕它看起来幼稚。泰勒斯的那句，也并不高明。';rep.classList.add('show');return;}
    sess.expl[i]=v;
    rep.innerHTML='<span class="muted">（'+s.p+'，同行正在提笔回复……）</span>';rep.classList.add('show');
    review({ stage: i, kind: 'explanation', view: v }).then(t=>{
      if(t){rep.innerHTML='<b>同行：</b>'+esc(t)+'<div class="muted aiopt">—— AI 扮演 · '+s.p+'</div>';}
      else{rep.innerHTML=fallbackComp(i,v)+'<div class="muted aiopt">—— 离线引导（未配置 AI 或连接失败）</div>';}
      cbtn.style.display='inline-block';
    });
    cbtn.onclick=()=>go(STAGE_BASE+i*4+2);
  };
});

/* ================= 第 3 步：检验（AI/离线） ================= */
STAGES.forEach((s,i)=>{
  $('tstb'+i).onclick=()=>{
    const own=$('tst'+i).value.trim(),rep=$('tstr'+i),cbtn=$('tstc'+i);
    let chosen=document.querySelector('.method.sel[data-i="'+i+'"]');
    let methodText=own?('「'+(own.length>24?own.slice(0,24)+'…':own)+'」'):null;
    let key=chosen?chosen.dataset.k:null;
    if(!methodText&&!key){rep.innerHTML='先选一种办法，或写下你自己的。空白记录可进不了报告。';rep.classList.add('show');return;}
    if(!methodText)methodText=s.methods.find(m=>m[0]===key)[1];
    const view=(sess.expl[i]||'（未留原话）');
    sess.log.push({stage:i,view,method:methodText});
    rep.innerHTML='<span class="muted">（同行们在评估你的方案……）</span>';rep.classList.add('show');
    review({ stage: i, kind: 'test', view, method: own || methodText }).then(t=>{
      if(t){rep.innerHTML='<b>同行：</b>'+esc(t)+'<div class="muted aiopt">—— AI 扮演 · '+s.p+'</div>';}
      else{
        let fb=key?s.testRes[key]:'没人试过这个路子——它可能打开新门，也可能一无所获，只有做了才知道。';
        rep.innerHTML='<b>同行：</b>'+fb+'<div class="muted aiopt">—— 离线引导（未配置 AI 或连接失败）</div>';
      }
      cbtn.style.display='inline-block';
    });
    cbtn.onclick=()=>go(STAGE_BASE+i*4+3);
  };
});
document.addEventListener('click',e=>{
  const next = e.target.closest('[data-next]');
  if (next) go(Number(next.dataset.next));
  const m=e.target.closest('.method');
  if(m){document.querySelectorAll('.method[data-i="'+m.dataset.i+'"]').forEach(x=>x.classList.remove('sel'));m.classList.add('sel');
    m.style.borderColor='var(--accent)';[...m.parentNode.children].forEach(x=>{if(x!==m)x.style.borderColor='';});}
});

/* ================= 扭秤 ================= */
const tor=$('tor'),tc=tor.getContext('2d');
let q1=0,r=50,q2=5,angle=0,records=[];
function force(){return q1===0?0:q1*q2*100/(r*r);}
function drawTor(){
  tc.clearRect(0,0,720,340);tc.fillStyle='#f6f6f7';tc.fillRect(0,0,720,340);
  const cx=300,cy=190;
  tc.strokeStyle='#b8b8bc';tc.beginPath();tc.moveTo(cx,26);tc.lineTo(cx,cy);tc.stroke();
  tc.fillStyle='#d9d9dc';rr(tc,cx-70,14,140,12,4);tc.fill();
  tc.strokeStyle='#d0d0d4';tc.beginPath();tc.arc(cx,cy,128,0,7);tc.stroke();
  for(let a=0;a<360;a+=15){const rad=a*Math.PI/180;tc.beginPath();tc.moveTo(cx+Math.cos(rad)*120,cy+Math.sin(rad)*120);tc.lineTo(cx+Math.cos(rad)*128,cy+Math.sin(rad)*128);tc.stroke();}
  const target=q1===0?0:clamp(force()*4,0,26)*Math.PI/180;
  angle+=(target-angle)*0.15;
  tc.save();tc.translate(cx,cy);tc.rotate(angle);
  tc.fillStyle='#2c2e33';rr(tc,-150,-5,300,10,5);tc.fill();
  tc.fillStyle='#b96e35';tc.beginPath();tc.arc(-150,0,17,0,7);tc.fill();
  tc.beginPath();tc.arc(150,0,17,0,7);tc.fill();
  tc.fillStyle='#5c4a33';tc.font='11px sans-serif';tc.textAlign='center';tc.fillText('B',150,4);
  tc.restore();
  const cxp=cx+150+17+18+r*2.6;
  tc.fillStyle='#8d8d93';rr(tc,cxp,182,26,16,3);tc.fill();
  tc.fillStyle=q2>0?'#c9853a':'#a9a9ad';tc.beginPath();tc.arc(cxp+4,cy,15,0,7);tc.fill();
  tc.fillStyle='#fff';tc.font='11px sans-serif';tc.fillText('C',cxp+4,cy+4);
  if(q1>0&&q2>0){const fx=cx+150*Math.cos(angle),fy=cy+150*Math.sin(angle);
    tc.fillStyle='rgba(48,86,211,.5)';
    for(let i=0;i<5;i++){const a=Math.random()*7;tc.beginPath();tc.arc((fx+cxp+4)/2+Math.cos(a)*8,(fy+cy)/2+Math.sin(a)*8,1.5,0,7);tc.fill();}}
  tc.fillStyle='#8b8b90';tc.font='12px sans-serif';tc.textAlign='center';
  tc.fillText('带刻度圆盘 · 悬丝 · 金属针与双球 · 带电球 C',360,325);
}
setInterval(()=>{if(cur===24)drawTor();},40);
$('rSlider').oninput=e=>{r=+e.target.value;$('rVal').textContent=r;$('fVal').textContent=force().toFixed(1);};
$('qSlider').oninput=e=>{q2=+e.target.value;$('qVal').textContent=q2;$('fVal').textContent=force().toFixed(1);};
$('chargeBtn').onclick=function(){
  q1=5;$('fVal').textContent=force().toFixed(1);
  this.textContent='✓ 金属针已带电';this.disabled=true;setTimeout(()=>{this.textContent='🧶 用毛皮摩擦金属针';this.disabled=false;},1500);
};
$('recBtn').onclick=()=>{
  if(q1===0){showHint('指针纹丝不动——器材好像还没"激活"。想想现象里，棒是怎么带上电的？');return;}
  records.push({r,q:q2,F:+(force()*(1+(Math.random()-0.5)*0.04)).toFixed(1)});
  const t=$('dataTable');t.style.display='table';
  const row=t.insertRow(-1);row.innerHTML='<td>'+records.length+'</td><td>'+r+'</td><td>'+q2+'</td><td>'+records[records.length-1].F+'</td>';
};
$('clrBtn').onclick=()=>{records=[];$('dataTable').style.display='none';[...$('dataTable').querySelectorAll('tr')].slice(1).forEach(tr=>tr.remove());};
let hintN=0;
const hints=[
 '每件器材都能摆弄：先用<b>毛皮摩擦金属针</b>——不摩擦的话，指针永远不会动。然后拖动"距离"滑杆，看 F 怎么变。',
 '看到变化后，按<b>"记录一组数据"</b>把当前的 r 和 F 存进表格。改变距离，多记几组（至少 4 组，距离差别大一点）。',
 '下一页注意两张图：<b>F 对 r</b> 是曲线，<b>F 对 1/r²</b> 是直线。直线就是库仑定律的核心。'
];
function showHint(html){$('hintBox').innerHTML='<b>提示 '+Math.min(hintN+1,3)+'/3：</b>'+html;$('hintBox').classList.add('show');}
$('hintBtn').onclick=()=>{if(hintN<hints.length){showHint(hints[hintN++]);}else{showHint('提示用完了。带着你现有的数据去下一页，让图替你说话。');$('hintBtn').disabled=true;}};

/* ================= 归纳 ================= */
function drawGraph(){
  const g=$('graph'),c=g.getContext('2d');c.clearRect(0,0,720,320);
  if(records.length<2){c.fillStyle='#8b8b90';c.font='14px sans-serif';c.textAlign='center';c.fillText('数据还不够——回到上一页，至少记录 2 组不同距离的数据（建议 4 组以上）',360,160);return;}
  const pts=records.map(rc=>({x:1/(rc.r*rc.r)*1e4,y:rc.F}));
  const maxX=Math.max(...pts.map(p=>p.x)),maxY=Math.max(...pts.map(p=>p.y),1);
  function frame(x0,y0,w,h,title){
    c.strokeStyle='#e0e0e2';c.strokeRect(x0,y0,w,h);
    c.fillStyle='#8b8b90';c.font='12px sans-serif';c.textAlign='center';c.fillText(title,x0+w/2,y0-8);
    c.beginPath();c.moveTo(x0,y0+h);c.lineTo(x0+w,y0+h);c.moveTo(x0,y0+h);c.lineTo(x0,y0);c.strokeStyle='#b8b8bc';c.stroke();
  }
  frame(60,60,260,200,'F — r');frame(420,60,240,200,'F — 1/r²');
  pts.forEach(p=>{c.fillStyle='#3056d3';c.beginPath();c.arc(60+p.x/maxX*240,260-p.y/maxY*180,4.5,0,7);c.fill();
    c.fillStyle='#e07b39';c.beginPath();c.arc(420+p.x/maxX*220,260-p.y/maxY*180,4.5,0,7);c.fill();});
  c.fillStyle='#8b8b90';c.font='11px sans-serif';
  c.fillText('r ↑',300,272);c.fillText('1/r² ↑',646,272);
}
$('g1Btn').onclick=()=>{
  const v=$('g1').value.trim(),r=$('g1Re');sess.g1=v;
  if(!v){r.innerHTML='先写一句你的判断，写错了也没关系——库仑之前所有人的猜想也未必全对。';r.classList.add('show');return;}
  const echo='你写「'+esc(v.length>24?v.slice(0,24)+'…':v)+'」。<br><br>';
  const hit=/平方|²|2次方|二次方|反比/.test(v);
  r.innerHTML=echo+(hit
   ?'<b>结论正确。</b>F 与 r² 成反比——橙色图上那些点连成一条过原点的直线，就是"平方反比"在数据里的长相。1785 年库仑正是靠这个形状下的结论。'
   :'注意两张图的差别：<b>F 对 r</b> 是弯下去的曲线；<b>F 对 1/r²</b> 是直线。"直线"在物理里几乎总是意味着某种正比。修正一下你的结论？');
  r.classList.add('show');
};
$('g1HintBtn').onclick=()=>{
  $('g1Hint').innerHTML='<b>提示：</b>比较相隔最远的两组数据——当 r 变成原来的 2 倍时，F 变成了几分之一？再试 3 倍。找一个不变的"倍数关系"。';
  $('g1Hint').classList.add('show');
};
const qs=$('qsim'),qc=qs.getContext('2d');
function drawQ(){
  const q1v=+$('q1s').value,q2v=+$('q2s').value;
  $('q1v').textContent=q1v;$('q2v').textContent=q2v;$('qF').textContent=(q1v*q2v).toFixed(0);
  qc.clearRect(0,0,720,240);qc.fillStyle='#f6f6f7';qc.fillRect(0,0,720,240);
  const sep=240-q1v*6,x1c=300,x2c=x1c+sep+40;
  qc.strokeStyle='#b8b8bc';qc.beginPath();qc.moveTo(120,120);qc.lineTo(x1c,120);qc.stroke();
  qc.fillStyle='#2c2e33';qc.beginPath();qc.arc(x1c,120,10+q1v*1.4,0,7);qc.fill();
  qc.fillStyle='#c9853a';qc.beginPath();qc.arc(x2c,120,10+q2v*1.4,0,7);qc.fill();
  qc.fillStyle='#fff';qc.font='11px sans-serif';qc.textAlign='center';
  qc.fillText('q₁',x1c,124);qc.fillText('q₂',x2c,124);
  for(let i=0;i<q1v*q2v/4;i++){const a=Math.random()*7;qc.fillStyle='rgba(48,86,211,.5)';qc.beginPath();qc.arc((x1c+x2c)/2+Math.cos(a)*14*Math.random(),120+Math.sin(a)*10*Math.random(),1.6,0,7);qc.fill();}
}
$('q1s').oninput=drawQ;$('q2s').oninput=drawQ;
$('g2Btn').onclick=()=>{
  const v=$('g2').value.trim(),r=$('g2Re');sess.g2=v;
  if(!v){r.innerHTML='摆弄一下两个滑杆，看 F 的数字怎么变，再写。';r.classList.add('show');return;}
  const echo='你写「'+esc(v.length>24?v.slice(0,24)+'…':v)+'」。<br><br>';
  const hit=/正比|乘|积/.test(v);
  r.innerHTML=echo+(hit?'<b>结论正确。</b>':'')+'F 与 q₁、q₂ 的<b>乘积</b>成正比——q₁ 翻倍，F 翻倍；两个都翻倍，F 变四倍。'+(hit?'你已经把库仑定律的两个部分都自己找齐了，下一页见全貌。':'去下一页，把两条规律合在一起。');
  r.classList.add('show');
};

/* ================= 史料剧场 ================= */
const th=$('thc'),tc2=th.getContext('2d');
const scenes=[
 {name:'富兰克林 → 普里斯特利',meta:'1755 · 1767',dur:15,bg:'#f6f6f7',dark:false,
  lines:[[0,'1755 年，富兰克林发现一件怪事：带电的金属杯里，悬着的软木球毫无反应。'],
         [4.5,'球明明碰到了杯壁，却感受不到任何电的作用力。'],
         [9.5,'1767 年，普里斯特利由此大胆猜想：电的力和引力一样，遵循平方反比。']],
  draw(t){
    const c=tc2;c.fillStyle='#f6f6f7';c.fillRect(0,0,720,300);
    c.strokeStyle='#8d8d93';c.lineWidth=5;
    c.beginPath();c.arc(360,150,110,Math.PI*1.15,Math.PI*1.85);c.stroke();
    c.beginPath();c.moveTo(215,105);c.lineTo(215,190);c.moveTo(505,105);c.lineTo(505,190);c.stroke();c.lineWidth=1;
    c.strokeStyle='#9a9ba1';c.beginPath();c.moveTo(360,60);c.lineTo(360,150);c.stroke();
    c.fillStyle='#d8c49a';c.beginPath();c.arc(360,162,11,0,7);c.fill();
    const rx=EASE(clamp(t/0.3,0,1))*30;
    c.fillStyle='#2c2e33';rr2(c,140-rx,120,60,12,5);c.fill();
    if(t>0.55&&Math.sin(t*30)>0){c.fillStyle='rgba(48,86,211,.6)';c.beginPath();c.arc(215,150,2.5,0,7);c.fill();}
    c.fillStyle='#8b8b90';c.font='12px sans-serif';c.textAlign='center';
    c.fillText('金属杯',360,240);c.fillText('软木球：静止不动',360,205);
  }},
 {name:'卡文迪许 · 罗比逊',meta:'1769 · 1772',dur:14,bg:'#f6f6f7',dark:false,
  lines:[[0,'这不是只有一次机会的发现。1769 年，罗比逊测出 1/r 的 2.06 次方——很近了，但发表得太晚。'],
         [4.5,'1772 年，卡文迪许用同心球实验测到偏差不足 1%——然后把论文锁进抽屉，终生不发表。'],
         [9.5,'平方反比"几乎"被发现了多少次？又"差点"被错过多少次？定律的诞生，一半靠实验，一半靠发表。']],
  draw(t){
    const c=tc2;c.fillStyle='#f6f6f7';c.fillRect(0,0,720,300);
    c.strokeStyle='#8d8d93';c.lineWidth=4;c.beginPath();c.arc(360,160,95,0,7);c.stroke();c.lineWidth=1;
    c.strokeStyle='#d0d0d4';c.beginPath();c.moveTo(360,20);c.lineTo(360,90);c.stroke();
    c.fillStyle='#b96e35';c.beginPath();c.arc(360,120,14,0,7);c.fill();
    c.fillStyle='#8b8b90';c.font='12px sans-serif';c.textAlign='center';
    c.fillText('大球壳',360,280);c.fillText('内球',360,155);
    c.strokeStyle='#d0d0d4';c.strokeRect(520,90,140,60);
    c.fillStyle='#3056d3';c.font='600 18px Georgia,serif';c.fillText('1/r^2.06',590,118);
    c.fillStyle='#b5473b';c.font='600 18px Georgia,serif';c.fillText('< 1%',590,140);
    c.fillStyle='#8b8b90';c.font='11px sans-serif';c.fillText('罗比逊 1769 · 卡文迪许 1772',590,158);
  }},
 {name:'库仑',meta:'1785 · 巴黎',dur:16,bg:'#1c2027',dark:true,
  lines:[[0,'1785 年，巴黎。工程师库仑为他设计了精密的扭秤：细银丝下挂一根配平的针。'],
         [4.5,'带电球靠近时，针被推开，银丝扭转——转过多少度，力就是多少。'],
         [9.5,'他抢在漏电毁掉数据之前完成读数，并单独测出漏电速率加以扣除。'],
         [13,'同年，两篇论文呈报法国皇家科学院。电学的第一条定量定律诞生——这次，它被发表了。']],
  draw(t){
    const c=tc2;c.fillStyle='#1c2027';c.fillRect(0,0,720,300);
    const cx=360,cy=170;
    c.strokeStyle='#4a5062';c.beginPath();c.moveTo(cx,26);c.lineTo(cx,cy);c.stroke();
    c.fillStyle='#3a4050';rr2(c,cx-80,14,160,12,4);c.fill();
    c.strokeStyle='#3f4557';c.beginPath();c.arc(cx,cy,120,0,7);c.stroke();
    const ang=EASE(clamp(t/0.5,0,1))*20*Math.PI/180*(0.8+0.2*Math.sin(t*6));
    c.save();c.translate(cx,cy);c.rotate(ang);
    c.fillStyle='#e8eaf0';rr2(c,-140,-4,280,8,4);c.fill();
    c.fillStyle='#c9853a';c.beginPath();c.arc(140,0,15,0,7);c.fill();
    c.beginPath();c.arc(-140,0,15,0,7);c.fill();c.restore();
    const cxp=cx+140+15+18+50;
    c.fillStyle='#c9853a';c.beginPath();c.arc(cxp,cy,13,0,7);c.fill();
    if(t>0.4&&Math.sin(t*24)>0){c.fillStyle='#e8d48b';c.beginPath();c.arc((cx+140*Math.cos(ang)+cxp)/2,(cy+140*Math.sin(ang))/2,2.5,0,7);c.fill();}
    c.fillStyle='#9aa0ae';c.font='12px sans-serif';c.textAlign='center';c.fillText('库仑扭秤',cx,292);
  }},
];
function rr2(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function avatar2(i,x,y){
  const c=tc2;c.fillStyle='#d9c4a5';c.beginPath();c.arc(x,y,14,0,7);c.fill();c.fillStyle='#2a2b30';
  if(i===0){c.beginPath();c.ellipse(x,y-6,12,9,0,Math.PI,0);c.fill();c.fillRect(x-14,y-9,28,4);}
  if(i===1){c.beginPath();c.ellipse(x,y-4,13,12,0,Math.PI,0);c.fill();}
  if(i===2){c.beginPath();c.arc(x,y-5,13,Math.PI,0);c.fill();c.fillRect(x-9,y-8,18,3);}
}
let sIdx=0,thT=0,tPlay=false,tRaf=0;
function drawTh(){
  const s=scenes[sIdx],c=tc2;
  c.clearRect(0,0,720,300);s.draw(thT);
  c.fillStyle=s.bg==='#1c2027'?'rgba(28,32,39,.9)':'rgba(255,255,255,.92)';
  rr2(c,18,16,230,54,10);c.fill();
  avatar2(sIdx,48,43);
  c.fillStyle=s.bg==='#1c2027'?'#e8eaf0':'#17181c';c.font='600 13px sans-serif';c.textAlign='left';
  c.fillText(s.name,76,38);
  c.fillStyle=s.bg==='#1c2027'?'#9aa0ae':'#8b8b90';c.font='11px sans-serif';c.fillText(s.meta,76,56);
  let line='';s.lines.forEach(l=>{if(thT>=l[0])line=l[1];});
  const sub=$('thSub');sub.textContent=line;sub.style.opacity=line?1:0;
  sub.style.color=s.dark?'#fff':'#4a4a4e';
  sub.style.textShadow=s.dark?'0 1px 6px rgba(0,0,0,.65)':'none';
  document.querySelectorAll('#dots i').forEach((d,i)=>d.style.background=i===sIdx?'#3056d3':'#e7e7e9');
}
function thLoop(){
  if(!tPlay)return;
  thT+=1/60;drawTh();
  if(thT<scenes[sIdx].dur)tRaf=requestAnimationFrame(thLoop);else tPlay=false;
}
function playScene(){thT=0;tPlay=true;cancelAnimationFrame(tRaf);drawTh();tRaf=requestAnimationFrame(thLoop);}
function startTh(){sIdx=0;playScene();}
$('thReplay').onclick=playScene;
$('thNext').onclick=()=>{
  if(sIdx<2){sIdx++;playScene();}
  else{$('thEnd').style.display='block';$('thEnd').scrollIntoView({behavior:'smooth',block:'nearest'});}
};

/* ================= 报告 ================= */
$('genBtn').onclick=()=>{
  const L=[];
  L.push('════ 实验报告 · 库仑定律 ════');
  L.push('课程：格物 · 重走物理学史（电 04）');
  L.push('日期：'+new Date().toLocaleDateString('zh-CN'));
  L.push('');
  L.push('【一、我的提问】');L.push(sess.question||'（未填写）');L.push('');
  L.push('【二、五站解释与检验】');
  if(sess.log.length){sess.log.forEach((e,i)=>L.push((i+1)+'. '+STAGES[e.stage].y+'：我的解释——'+e.view.slice(0,30)+(e.view.length>30?'…':'')+'；检验——'+e.method));}
  else L.push('（未记录）');L.push('');
  L.push('【三、实验记录】');
  if(records.length){L.push('r（格）   q    F（格）');
    records.forEach(rc=>L.push(String(rc.r).padEnd(8)+String(rc.q).padEnd(5)+rc.F));}
  else L.push('（未记录数据）');L.push('');
  L.push('【四、归纳一：F 与 r】');L.push(sess.g1||'（未填写）');L.push('');
  L.push('【五、归纳二：F 与电量】');L.push(sess.g2||'（未填写）');L.push('');
  L.push('【六、结论与反思】');L.push($('concl').value.trim()||'（未填写）');L.push('');
  L.push('【七、最终结论（库仑定律）】');
  L.push('F = k·q₁q₂/r²；与 r² 成反比、与电量乘积成正比。');
  L.push('');
  L.push('【来源】Coulomb 1785；du Fay 1733；Franklin 1751；Priestley 1767；Robison（1801 发表）；Maxwell 编 Cavendish 文集 1879；Heilbron 1979；Feynman 讲义卷二；郭奕玲/沈慧君《物理学史》；Whittaker 1910；Gilbert《De Magnete》1600。');
  const txt=L.join('\n');
  const out=$('reportOut');out.textContent=txt;out.style.display='block';
  $('copyBtn').style.display='inline-block';$('dlBtn').style.display='inline-block';
  out.dataset.txt=txt;
  try{const p=JSON.parse(localStorage.getItem('gewu-progress')||'{}');p.dian04=true;localStorage.setItem('gewu-progress',JSON.stringify(p));}catch(e){}
  anime({targets:'#reportOut',opacity:[0,1],duration:500,easing:'easeOutQuad'});
};
$('copyBtn').onclick=()=>{
  const t=$('reportOut').dataset.txt;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>{$('copyBtn').textContent='✓ 已复制';setTimeout(()=>$('copyBtn').textContent='📋 复制报告',1500);});
  else{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();}
};
$('dlBtn').onclick=()=>{
  const blob=new Blob([$('reportOut').dataset.txt],{type:'text/plain;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='实验报告-库仑定律.txt';a.click();URL.revokeObjectURL(a.href);
};
go(1);
