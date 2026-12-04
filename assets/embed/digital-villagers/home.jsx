// 金埭村 home / roster screen — editorial magazine spread (闽南侨乡版)

function Home({ onOpen }) {
  return (
    <div className="shell">
      <Masthead />
      <Hero />
      <Roster onOpen={onOpen} />
      <BottomStripe />
    </div>
  );
}

function Masthead() {
  const today = new Date();
  const dateStr = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`;
  return (
    <div className="mast">
      <div className="mast-l">
        <div className="mast-mark">
          金<span className="red">埭</span>村
        </div>
        <div className="mast-sub">
          JINDAI · A VILLAGE THAT TALKS<br/>
          闽南侨乡 · 数字村民计划 · {dateStr}
        </div>
      </div>
      <div className="mast-c">
        <span className="dot" />
        <span>LIVE · 八位村民已上线</span>
      </div>
      <div className="mast-r">
        <span>NO. <span className="num">08</span></span>
        <span>VOL. 第一卷</span>
        <span>布展展示版</span>
      </div>
    </div>
  );
}



function Hero() {
  return (
    <div className="hero">
      <h1 className="hero-title">
        <span className="row1">{'\u6751\u5b50\u91cc\uff0c'}</span>
        <span className="row2">{'\u4f4f\u7740\u516b\u4f4d\u3002'}</span>
        <span className="row3">
          {'\u53e4\u539d\u3001\u756a\u4ed4\u697c\u3001\u6ef4\u6c34\u517d\u3001\u5927\u6995\u6811\u3001\u9999\u8549\u3001\u82f9\u679c\u3001\u6a58\u5b50\uff0c\u8fd8\u6709\u4e00\u4e2a\u4e0b\u5357\u6d0b\u7684\u5c0f\u6c34\u5ba2\u3002'}
          {'\u70b9\u5f00\u4efb\u4f55\u4e00\u4f4d\uff0c\u542c\u4ed6\u8bf4\u8bdd\u3001\u770b\u4ed6\u5b88\u7684\u5730\u65b9\u3001\u548c\u4ed6\u5408\u4e2a\u5f71\u3002'}
          <span className="seal">{'\u91d1\u57ed \u00b7 \u6570\u5b57\u6751\u6c11'}</span>
        </span>
      </h1>
      <div className="hero-r">
        <p>
          {'\u8fd9\u662f '}<b style={{color:'var(--ink)'}}>{'\u91d1\u57ed\u6751\u6570\u5b57 IP \u8ba1\u5212'}</b>{' \u7684\u73b0\u573a\u5c55\u793a\u5165\u53e3\u3002'}
          {'\u516b\u4e2a\u89d2\u8272\uff0c\u5bf9\u5e94\u6751\u91cc\u7684\u516b\u5904\u8bb0\u5fc6\u573a\u666f\uff1b\u4ed6\u4eec\u4e0d\u662f\u5bfc\u6e38\uff0c\u66f4\u50cf\u80af\u5750\u4e0b\u6765\u966a\u4f60\u8bf4\u8bdd\u7684\u90bb\u5c45\u3002'}
          {'\u542c\u4e00\u53e5\u58f0\u97f3\uff0c\u8ba9\u6751\u5b50\u7684\u6765\u6e90\u788e\u7247\u6162\u6162\u663e\u5f71\uff0c\u518d\u8fdb\u5165\u5c5e\u4e8e\u4ed6\u7684\u5730\u65b9\u3002'}
        </p>
        <div className="meta">
          <div>{'\u89d2\u8272 \u00b7 '}<b>8</b>{' \u4f4d'}</div>
          <div>{'\u8bed\u97f3 \u00b7 \u89d2\u8272\u5f55\u97f3 \u00b7 \u4e94\u53e5\u53f0\u8bcd\u91c7\u96c6'}</div>
          <div>{'\u8bb0\u5fc6\u573a\u666f \u00b7 \u8001\u539d\u9662 \u00b7 \u756a\u4ed4\u697c \u00b7 \u6995\u6811\u4e0b \u00b7 \u5c4b\u810a\u6ef4\u6c34\u517d \u00b7 \u679c\u56ed'}</div>
          <div>{'\u5c55\u793a \u00b7 \u91d1\u57ed\u6751\u6570\u5b57\u6751\u6c11'}</div>
        </div>
      </div>
    </div>
  );
}

function Roster({ onOpen }) {
  // editorial rhythm: rows alternate sizes
  const layout = ['s3', 's3', 's3', 's3', 's3 tall', 's3', 's3', 's3'];
  return (
    <div className="roster">
      {window.VILLAGERS.map((v, i) => (
        <RosterCard key={v.id} v={v} sizeClass={layout[i] || 's3'} onOpen={onOpen} />
      ))}
    </div>
  );
}

function RosterCard({ v, sizeClass, onOpen }) {
  const imgWrapRef = React.useRef(null);
  const cardW = Math.min(360, Math.max(220, Math.round(window.innerWidth / 6)));
  const fragments = (v.memories || []).slice(0, 3);
  const handle = (e) => {
    const card = e.currentTarget;
    const wrap = imgWrapRef.current;
    const cr = card.getBoundingClientRect();
    const wr = wrap ? wrap.getBoundingClientRect() : cr;
    onOpen(v.id, {
      x: cr.left + cr.width / 2,
      y: cr.top + cr.height / 2,
      fromRect: { x: wr.left, y: wr.top, w: wr.width, h: wr.height },
    });
  };
  const style = {
    '--c-accent': v.accent,
    '--c-accent-ink': v.accentInk,
  };
  return (
    <button
      className={`card ${sizeClass}`}
      style={style}
      onClick={handle}
      data-screen-label={`Roster · ${v.no} ${v.name}`}
      data-villager={v.id}
      aria-label={`打开 ${v.name}，${v.epithet}，${v.plaza}`}
    >
      <div className="card-burst" />
      <div className="card-top">
        <div className="card-no">{v.no}</div>
        <div className="card-tag">{v.pinyin.toUpperCase()}</div>
      </div>
      <div className="card-img-wrap" ref={imgWrapRef}>
        <div className="card-source-map" aria-hidden="true">
          {fragments.map((m, i) => (
            <span key={`${m.item}-${i}`} className={`card-source-chip c${i + 1}`}>
              {m.item}
            </span>
          ))}
        </div>
        <CharImg v={v} width={cardW} className="card-img" />
      </div>
      <div className="card-bottom">
        <div className="card-name">{v.name}</div>
        <div className="card-epithet">{v.epithet}</div>
        <div className="card-plaza">{v.plaza}</div>
      </div>
    </button>
  );
}

function BottomStripe() {
  const ticker = '古厝 · 番仔楼 · 大榕树 · 滴水兽 · 侨批 · 苹果 · 橘子 · 香蕉 · ';
  const repeated = Array(8).fill(ticker).join('');
  return (
    <div className="stripe">
      <div>金埭 · 数字村民</div>
      <div className="marquee">
        <span>{repeated}{repeated}</span>
      </div>
      <div>{'\u5e03\u5c55\u5c55\u793a \u00b7 2026'}</div>
    </div>
  );
}

window.Home = Home;
