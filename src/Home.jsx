import React, { useRef, useState } from 'react';
import anime from 'animejs';
import { mount } from './mount.jsx';
import './Home.css';

function Home() {
  const map = useRef(null);
  const timer = useRef();
  const [message, setMessage] = useState('');
  let progress;
  try {
    progress = JSON.parse(localStorage.getItem('gewu-progress'));
  } catch {
    // A missing or unreadable record leaves both levels open.
  }

  function selectModule(event) {
    const card = event.currentTarget;
    const open = card.dataset.m === 'dian';
    setMessage(open ? '电学 · 发现之路' : '「' + card.querySelector('.name').textContent + '」板块建设中，先去玩「电」吧');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(''), 1800);
    if (open) {
      map.current.style.display = 'block';
      anime({ targets: '#chain .node', translateY: [14, 0], opacity: [0, 1], delay: anime.stagger(70), duration: 520, easing: 'easeOutQuad' });
      map.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return <>
    <h1 className="sr-only" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>格物：重走物理学史，声光电力热五大板块互动游戏</h1>
    <div className="wrap">
      <header>
        <div className="logo">格物 <span>GeWu</span></div>
        <div className="sub">重走物理学史 · RDFZ AI Challenge 2026</div>
      </header>

      <section className="hero">
        <h1>别背结论。<br /><b>自己把物理发现一遍。</b></h1>
        <p>每一个板块，都从一件真实的怪事开始：你先提问，再动手实验，最后看看历史上的物理学家当年是怎么做的。你走的路，和他们走过的路，会并排放在一起。</p>
      </section>

      <div className="sec-label">选择一个板块</div>
      <div className="mods" id="mods">
        <button onClick={selectModule} className="mod locked" data-m="sound">
          <svg viewBox="0 0 34 34"><path d="M6 17h3l3-6 4 12 3-9 2 3h7"/></svg>
          <div className="name">声</div><div className="st">建设中</div>
        </button>
        <button onClick={selectModule} className="mod locked" data-m="light">
          <svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="5"/><path d="M17 4v4M17 26v4M4 17h4M26 17h4M8 8l3 3M23 23l3 3M26 8l-3 3M11 23l-3 3"/></svg>
          <div className="name">光</div><div className="st">建设中</div>
        </button>
        <button onClick={selectModule} className="mod open" data-m="dian">
          <svg viewBox="0 0 34 34"><path d="M19 4 8 19h7l-2 11 13-16h-8l1-10z"/></svg>
          <div className="name">电</div><div className="st">2 / 6 关开放</div>
        </button>
        <button onClick={selectModule} className="mod locked" data-m="heat">
          <svg viewBox="0 0 34 34"><path d="M14 6a3 3 0 0 1 6 0v13a6 6 0 1 1-6 0z"/><circle cx="17" cy="24" r="2"/></svg>
          <div className="name">热</div><div className="st">建设中</div>
        </button>
        <button onClick={selectModule} className="mod locked" data-m="force">
          <svg viewBox="0 0 34 34"><path d="M5 26 26 8M26 8h-8M26 8v8M5 26h8M5 26v-8"/></svg>
          <div className="name">力</div><div className="st">建设中</div>
        </button>
      </div>

      {/* 电学知识地图 */}
      <section ref={map} id="map">
        <div className="map-head">
          <h2>电 · 发现之路</h2>
          <span className="muted">从任何一关都可以直接进入</span>
        </div>
        <div className="chain" id="chain">
          <a className="node playable" href="game-friction.html">
            <div className="done-mark" id="done1" style={{ display: progress?.dian01 ? 'block' : 'none' }}>✓ 已通关</div>
            <div className="no">01 · 初中</div>
            <div className="t">琥珀之谜</div>
            <div className="d">梳子为什么能吸住纸屑？从 2600 年前的琥珀讲起。</div>
            <span className="go">进入 →</span>
          </a>
          <div className="node locked">
            <div className="no">02 · 初中</div>
            <div className="t">雷电的本质</div>
            <div className="d">天上的闪电，和梳子上的火花，是同一种东西吗？</div>
            <span className="go">建设中</span>
          </div>
          <div className="node locked">
            <div className="no">03 · 初中</div>
            <div className="t">两种电荷</div>
            <div className="d">为什么有的吸、有的斥？杜菲的分拣实验。</div>
            <span className="go">建设中</span>
          </div>
          <a className="node playable" href="game-coulomb.html">
            <div className="done-mark" id="done4" style={{ display: progress?.dian04 ? 'block' : 'none' }}>✓ 已通关</div>
            <div className="no">04 · 初高中</div>
            <div className="t">库仑定律</div>
            <div className="d">亮出你对电的解释，看看和哪位科学家想到一起——走他的路，对的走到底，错的亲手修正它。</div>
            <span className="go">进入 →</span>
          </a>
          <div className="node locked">
            <div className="no">05 · 初高中</div>
            <div className="t">电流的诞生</div>
            <div className="d">青蛙腿的抽动，引出伏打电堆——第一块电池。</div>
            <span className="go">建设中</span>
          </div>
          <div className="node locked">
            <div className="no">06 · 高中</div>
            <div className="t">磁生电</div>
            <div className="d">法拉第十年执念：磁铁能不能"变"出电来？</div>
            <span className="go">建设中</span>
          </div>
        </div>
        <p className="note">六关是一条完整的推理链：琥珀之谜发现"电"的存在，雷电实验证明天上地下是同一种东西，杜菲分出两种电荷，<b>库仑把力变成公式</b>，伏打让电持续流动，法拉第让磁生出电。<b>但你不必从头玩起</b>——每一关都是独立的游戏，从任何一关进入都能玩懂；只有连起来通关，才能看到这条链完整的样子。</p>
      </section>

      <footer>
        <span>格物 GeWu · 原型 v0.2 · 反馈入口见项目 README</span>
        <span>动效 <a href="https://github.com/juliangarnier/anime" target="_blank">anime.js (MIT)</a> · 实验模拟思路参考 <a href="https://phet.colorado.edu/" target="_blank">PhET</a></span>
      </footer>
    </div>
    <div id="toast" role="status" style={{ opacity: message ? 1 : 0 }}>{message}</div>
  </>;
}

mount(<Home />);
