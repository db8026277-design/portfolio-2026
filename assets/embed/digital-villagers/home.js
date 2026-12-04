// 金埭村 home / roster screen — editorial magazine spread (闽南侨乡版)

function Home({
  onOpen
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement(Masthead, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Roster, {
    onOpen: onOpen
  }), /*#__PURE__*/React.createElement(BottomStripe, null));
}
function Masthead() {
  const today = new Date();
  const dateStr = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`;
  return /*#__PURE__*/React.createElement("div", {
    className: "mast"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mast-l"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mast-mark"
  }, "\u91D1", /*#__PURE__*/React.createElement("span", {
    className: "red"
  }, "\u57ED"), "\u6751"), /*#__PURE__*/React.createElement("div", {
    className: "mast-sub"
  }, "JINDAI \xB7 A VILLAGE THAT TALKS", /*#__PURE__*/React.createElement("br", null), "\u95FD\u5357\u4FA8\u4E61 \xB7 \u6570\u5B57\u6751\u6C11\u8BA1\u5212 \xB7 ", dateStr)), /*#__PURE__*/React.createElement("div", {
    className: "mast-c"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), /*#__PURE__*/React.createElement("span", null, "LIVE \xB7 \u516B\u4F4D\u6751\u6C11\u5DF2\u4E0A\u7EBF")), /*#__PURE__*/React.createElement("div", {
    className: "mast-r"
  }, /*#__PURE__*/React.createElement("span", null, "NO. ", /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, "08")), /*#__PURE__*/React.createElement("span", null, "VOL. \u7B2C\u4E00\u5377"), /*#__PURE__*/React.createElement("span", null, "\u5E03\u5C55\u5C55\u793A\u7248")));
}
function Hero() {
  return /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero-title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "row1"
  }, '\u6751\u5b50\u91cc\uff0c'), /*#__PURE__*/React.createElement("span", {
    className: "row2"
  }, '\u4f4f\u7740\u516b\u4f4d\u3002'), /*#__PURE__*/React.createElement("span", {
    className: "row3"
  }, '\u53e4\u539d\u3001\u756a\u4ed4\u697c\u3001\u6ef4\u6c34\u517d\u3001\u5927\u6995\u6811\u3001\u9999\u8549\u3001\u82f9\u679c\u3001\u6a58\u5b50\uff0c\u8fd8\u6709\u4e00\u4e2a\u4e0b\u5357\u6d0b\u7684\u5c0f\u6c34\u5ba2\u3002', '\u70b9\u5f00\u4efb\u4f55\u4e00\u4f4d\uff0c\u542c\u4ed6\u8bf4\u8bdd\u3001\u770b\u4ed6\u5b88\u7684\u5730\u65b9\u3001\u548c\u4ed6\u5408\u4e2a\u5f71\u3002', /*#__PURE__*/React.createElement("span", {
    className: "seal"
  }, '\u91d1\u57ed \u00b7 \u6570\u5b57\u6751\u6c11'))), /*#__PURE__*/React.createElement("div", {
    className: "hero-r"
  }, /*#__PURE__*/React.createElement("p", null, '\u8fd9\u662f ', /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--ink)'
    }
  }, '\u91d1\u57ed\u6751\u6570\u5b57 IP \u8ba1\u5212'), ' \u7684\u73b0\u573a\u5c55\u793a\u5165\u53e3\u3002', '\u516b\u4e2a\u89d2\u8272\uff0c\u5bf9\u5e94\u6751\u91cc\u7684\u516b\u5904\u8bb0\u5fc6\u573a\u666f\uff1b\u4ed6\u4eec\u4e0d\u662f\u5bfc\u6e38\uff0c\u66f4\u50cf\u80af\u5750\u4e0b\u6765\u966a\u4f60\u8bf4\u8bdd\u7684\u90bb\u5c45\u3002', '\u542c\u4e00\u53e5\u58f0\u97f3\uff0c\u8ba9\u6751\u5b50\u7684\u6765\u6e90\u788e\u7247\u6162\u6162\u663e\u5f71\uff0c\u518d\u8fdb\u5165\u5c5e\u4e8e\u4ed6\u7684\u5730\u65b9\u3002'), /*#__PURE__*/React.createElement("div", {
    className: "meta"
  }, /*#__PURE__*/React.createElement("div", null, '\u89d2\u8272 \u00b7 ', /*#__PURE__*/React.createElement("b", null, "8"), ' \u4f4d'), /*#__PURE__*/React.createElement("div", null, '\u8bed\u97f3 \u00b7 \u89d2\u8272\u5f55\u97f3 \u00b7 \u4e94\u53e5\u53f0\u8bcd\u91c7\u96c6'), /*#__PURE__*/React.createElement("div", null, '\u8bb0\u5fc6\u573a\u666f \u00b7 \u8001\u539d\u9662 \u00b7 \u756a\u4ed4\u697c \u00b7 \u6995\u6811\u4e0b \u00b7 \u5c4b\u810a\u6ef4\u6c34\u517d \u00b7 \u679c\u56ed'), /*#__PURE__*/React.createElement("div", null, '\u5c55\u793a \u00b7 \u91d1\u57ed\u6751\u6570\u5b57\u6751\u6c11'))));
}
function Roster({
  onOpen
}) {
  // editorial rhythm: rows alternate sizes
  const layout = ['s3', 's3', 's3', 's3', 's3 tall', 's3', 's3', 's3'];
  return /*#__PURE__*/React.createElement("div", {
    className: "roster"
  }, window.VILLAGERS.map((v, i) => /*#__PURE__*/React.createElement(RosterCard, {
    key: v.id,
    v: v,
    sizeClass: layout[i] || 's3',
    onOpen: onOpen
  })));
}
function RosterCard({
  v,
  sizeClass,
  onOpen
}) {
  const imgWrapRef = React.useRef(null);
  const cardW = Math.min(360, Math.max(220, Math.round(window.innerWidth / 6)));
  const fragments = (v.memories || []).slice(0, 3);
  const handle = e => {
    const card = e.currentTarget;
    const wrap = imgWrapRef.current;
    const cr = card.getBoundingClientRect();
    const wr = wrap ? wrap.getBoundingClientRect() : cr;
    onOpen(v.id, {
      x: cr.left + cr.width / 2,
      y: cr.top + cr.height / 2,
      fromRect: {
        x: wr.left,
        y: wr.top,
        w: wr.width,
        h: wr.height
      }
    });
  };
  const style = {
    '--c-accent': v.accent,
    '--c-accent-ink': v.accentInk
  };
  return /*#__PURE__*/React.createElement("button", {
    className: `card ${sizeClass}`,
    style: style,
    onClick: handle,
    "data-screen-label": `Roster · ${v.no} ${v.name}`,
    "data-villager": v.id,
    "aria-label": `打开 ${v.name}，${v.epithet}，${v.plaza}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-burst"
  }), /*#__PURE__*/React.createElement("div", {
    className: "card-top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-no"
  }, v.no), /*#__PURE__*/React.createElement("div", {
    className: "card-tag"
  }, v.pinyin.toUpperCase())), /*#__PURE__*/React.createElement("div", {
    className: "card-img-wrap",
    ref: imgWrapRef
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-source-map",
    "aria-hidden": "true"
  }, fragments.map((m, i) => /*#__PURE__*/React.createElement("span", {
    key: `${m.item}-${i}`,
    className: `card-source-chip c${i + 1}`
  }, m.item))), /*#__PURE__*/React.createElement(CharImg, {
    v: v,
    width: cardW,
    className: "card-img"
  })), /*#__PURE__*/React.createElement("div", {
    className: "card-bottom"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-name"
  }, v.name), /*#__PURE__*/React.createElement("div", {
    className: "card-epithet"
  }, v.epithet), /*#__PURE__*/React.createElement("div", {
    className: "card-plaza"
  }, v.plaza)));
}
function BottomStripe() {
  const ticker = '古厝 · 番仔楼 · 大榕树 · 滴水兽 · 侨批 · 苹果 · 橘子 · 香蕉 · ';
  const repeated = Array(8).fill(ticker).join('');
  return /*#__PURE__*/React.createElement("div", {
    className: "stripe"
  }, /*#__PURE__*/React.createElement("div", null, "\u91D1\u57ED \xB7 \u6570\u5B57\u6751\u6C11"), /*#__PURE__*/React.createElement("div", {
    className: "marquee"
  }, /*#__PURE__*/React.createElement("span", null, repeated, repeated)), /*#__PURE__*/React.createElement("div", null, '\u5e03\u5c55\u5c55\u793a \u00b7 2026'));
}
window.Home = Home;