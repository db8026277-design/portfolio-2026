// 金埭村 character detail stage — VOICE chat (random + fixed modes)

function Stage({
  villager,
  origin,
  onClose,
  onPrev,
  onNext,
  autoVoice
}) {
  const v = villager;
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext]);
  const stageRef = React.useRef(null);
  const galleryRef = React.useRef(null);
  const portraitRef = React.useRef(null);
  const [speaking, setSpeaking] = React.useState(false);
  const [closing, setClosing] = React.useState(false);
  const [selfieOpen, setSelfieOpen] = React.useState(false);
  const [echoOpen, setEchoOpen] = React.useState(false);
  const [currentLine, setCurrentLine] = React.useState(v.signature);
  const [voiceMark, setVoiceMark] = React.useState(null);
  const [activeMemory, setActiveMemory] = React.useState(0);
  const [sceneShotsById, setSceneShotsById] = React.useState({});
  // flight state: 'flying-in' | 'idle' | 'flying-out'
  const [flight, setFlight] = React.useState(origin?.fromRect ? 'flying-in' : 'idle');
  const [flightRects, setFlightRects] = React.useState(null);

  // measure portrait target rect after layout, then trigger flight-in
  React.useLayoutEffect(() => {
    if (!origin?.fromRect || !portraitRef.current) {
      setFlight('idle');
      return;
    }
    const target = portraitRef.current.getBoundingClientRect();
    setFlightRects({
      from: origin.fromRect,
      to: {
        x: target.left,
        y: target.top,
        w: target.width,
        h: target.height
      }
    });
  }, [v.id]);

  // when flight finishes, set to idle
  const onFlightEnd = () => setFlight('idle');

  // play signature voice line on open (only after flight settles)
  React.useEffect(() => {
    if (autoVoice && flight === 'idle' && v.audio?.signature) {
      const t = setTimeout(() => speak(v.signature, v.voice, setSpeaking, v.audio?.signature), 200);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [v.id, autoVoice, flight]);
  React.useEffect(() => {
    return () => {
      try {
        speechSynthesis.cancel();
      } catch (e) {}
    };
  }, [v.id]);
  React.useEffect(() => {
    setCurrentLine(v.signature);
    setVoiceMark(null);
    setActiveMemory(0);
  }, [v.id]);
  React.useEffect(() => {
    if (!voiceMark) return undefined;
    const t = setTimeout(() => setVoiceMark(null), 2200);
    return () => clearTimeout(t);
  }, [voiceMark]);
  const close = () => {
    try {
      speechSynthesis.cancel();
    } catch (e) {}
    // try to fly back to the card if it's still findable
    const card = document.querySelector(`[data-villager="${v.id}"] .card-img-wrap`);
    if (card && portraitRef.current) {
      const portraitRect = portraitRef.current.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      setFlightRects({
        from: {
          x: portraitRect.left,
          y: portraitRect.top,
          w: portraitRect.width,
          h: portraitRect.height
        },
        to: {
          x: cardRect.left,
          y: cardRect.top,
          w: cardRect.width,
          h: cardRect.height
        }
      });
      setFlight('flying-out');
      // close after flight completes
      setTimeout(() => {
        setClosing(true);
        setTimeout(() => onClose(), 380);
      }, 600);
    } else {
      setClosing(true);
      setTimeout(() => onClose(), 480);
    }
  };
  const scrollToGallery = () => {
    if (galleryRef.current && stageRef.current) {
      const top = galleryRef.current.getBoundingClientRect().top + stageRef.current.scrollTop - 40;
      stageRef.current.scrollTo({
        top,
        behavior: 'smooth'
      });
    }
  };
  const sayLine = (text, audioSrc, lineIndex) => {
    setCurrentLine(text);
    if (typeof lineIndex === 'number') {
      setActiveMemory(lineIndex);
      setVoiceMark({
        key: `${v.id}-${lineIndex}-${Date.now()}`,
        line: lineIndex + 1,
        place: v.plaza
      });
    }
    speak(text, v.voice, setSpeaking, audioSrc);
  };
  const addSceneShot = React.useCallback(shot => {
    if (!shot) return;
    setSceneShotsById(prev => {
      const next = [{
        src: shot,
        at: Date.now()
      }, ...(prev[v.id] || [])].slice(0, 3);
      return {
        ...prev,
        [v.id]: next
      };
    });
  }, [v.id]);
  const replaySignature = () => {
    if (v.audio?.signature) sayLine(v.signature, v.audio.signature);else if (v.lines?.[0]) sayLine(v.lines[0], v.audio?.lines?.[0], 0);
  };
  const style = {
    '--accent': v.accent,
    '--accent-ink': v.accentInk,
    '--accent-paper': v.paper,
    '--ox': origin ? `${origin.x}px` : '50%',
    '--oy': origin ? `${origin.y}px` : '50%'
  };

  // hide static portrait during flight; flier renders on top
  const hidePortrait = flight === 'flying-in' || flight === 'flying-out';
  return /*#__PURE__*/React.createElement("div", {
    ref: stageRef,
    className: `stage ${closing ? 'closing' : ''} ${speaking ? 'speaking' : ''}`,
    style: style,
    "data-screen-label": `Stage · ${v.no} ${v.name}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "stage-shell"
  }, /*#__PURE__*/React.createElement(StageTop, {
    v: v,
    onClose: close
  }), /*#__PURE__*/React.createElement("div", {
    className: "stage-body"
  }, /*#__PURE__*/React.createElement(HeroPortrait, {
    v: v,
    portraitRef: portraitRef,
    hide: hidePortrait
  }), /*#__PURE__*/React.createElement(DetailColumn, {
    v: v,
    speaking: speaking,
    currentLine: currentLine,
    voiceMark: voiceMark,
    activeMemory: activeMemory,
    onSay: sayLine,
    onReplay: replaySignature,
    onSelfie: () => setSelfieOpen(true),
    onEcho: () => setEchoOpen(true),
    onVisit: scrollToGallery
  })), /*#__PURE__*/React.createElement(GalleryStrip, {
    v: v,
    galleryRef: galleryRef,
    sceneShots: sceneShotsById[v.id] || []
  })), /*#__PURE__*/React.createElement(StageNav, {
    onPrev: onPrev,
    onNext: onNext
  }), selfieOpen && /*#__PURE__*/React.createElement(SelfieModal, {
    v: v,
    onClose: () => setSelfieOpen(false),
    onCapture: addSceneShot
  }), echoOpen && /*#__PURE__*/React.createElement(EchoBooth, {
    v: v,
    onClose: () => setEchoOpen(false)
  }), flight !== 'idle' && flightRects && /*#__PURE__*/React.createElement(CharacterFlier, {
    v: v,
    from: flightRects.from,
    to: flightRects.to,
    direction: flight,
    onEnd: onFlightEnd
  }));
}

/* -----------------------------------------------------------
   CharacterFlier — animates the character image from card rect
   to portrait rect (or reverse) with a Q-bounce + arc.
   ----------------------------------------------------------- */
function CharacterFlier({
  v,
  from,
  to,
  direction,
  onEnd
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    Object.assign(el.style, {
      position: 'fixed',
      left: `${from.x}px`,
      top: `${from.y}px`,
      width: `${from.w}px`,
      height: `${from.h}px`,
      zIndex: 70,
      pointerEvents: 'none',
      transformOrigin: 'center center',
      willChange: 'transform'
    });
    const dx = to.x + to.w / 2 - (from.x + from.w / 2);
    const dy = to.y + to.h / 2 - (from.y + from.h / 2);
    const scale = Math.max(to.w / from.w, to.h / from.h);
    const apex = direction === 'flying-in' ? -80 : -40;
    const dur = direction === 'flying-in' ? 900 : 600;
    const easing = direction === 'flying-in' ? 'cubic-bezier(.2,.9,.3,1.2)' : 'cubic-bezier(.5,0,.7,.1)';
    const kf = direction === 'flying-in' ? [{
      transform: 'translate(0,0) scale(1) rotate(-2deg)',
      offset: 0
    }, {
      transform: `translate(${dx * 0.18}px, ${apex}px) scale(${1 + (scale - 1) * 0.2}) rotate(-12deg)`,
      offset: 0.22
    }, {
      transform: `translate(${dx * 0.6}px, ${dy * 0.5 + apex * 0.4}px) scale(${1 + (scale - 1) * 0.6}) rotate(8deg)`,
      offset: 0.55
    }, {
      transform: `translate(${dx}px, ${dy + 10}px) scale(${scale * 1.03}) rotate(-2deg)`,
      offset: 0.85
    }, {
      transform: `translate(${dx}px, ${dy}px) scale(${scale}) rotate(0)`,
      offset: 1
    }] : [{
      transform: 'translate(0,0) scale(1) rotate(0)',
      offset: 0
    }, {
      transform: `translate(${dx * 0.5}px, ${dy * 0.4 + apex}px) scale(${1 - (1 - 1 / scale) * 0.5}) rotate(6deg)`,
      offset: 0.5
    }, {
      transform: `translate(${dx}px, ${dy}px) scale(${1 / scale}) rotate(0)`,
      offset: 1
    }];
    const anim = el.animate(kf, {
      duration: dur,
      easing,
      fill: 'forwards'
    });
    anim.onfinish = () => onEnd && onEnd();
    return () => {
      try {
        anim.cancel();
      } catch (e) {}
    };
  }, [from.x, from.y, from.w, from.h, to.x, to.y, to.w, to.h, direction]);
  return /*#__PURE__*/React.createElement("div", {
    ref: ref
  }, v.src ? /*#__PURE__*/React.createElement("img", {
    src: v.src,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      filter: 'drop-shadow(0 18px 24px rgba(26,26,42,0.32))'
    }
  }) : /*#__PURE__*/React.createElement(CharImg, {
    v: v,
    width: Math.round(from.w),
    dropShadow: true,
    style: {
      width: '100%',
      height: '100%'
    }
  }));
}

/* -----------------------------------------------------------
   Web Speech API helper — speak Chinese line with character voice profile
   ----------------------------------------------------------- */
let currentAudio = null;
function stopVoice() {
  try {
    speechSynthesis.cancel();
  } catch (e) {}
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (e) {}
    currentAudio = null;
  }
}
function speak(text, profile, setSpeaking, audioSrc) {
  stopVoice();
  if (audioSrc) {
    const audio = new Audio(audioSrc);
    currentAudio = audio;
    audio.onplay = () => setSpeaking && setSpeaking(true);
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      setSpeaking && setSpeaking(false);
    };
    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      setSpeaking && setSpeaking(false);
    };
    audio.play().catch(() => {
      if (currentAudio === audio) currentAudio = null;
      setSpeaking && setSpeaking(false);
    });
    return;
  }
  speakWithTts(text, profile, setSpeaking);
}
function speakWithTts(text, profile, setSpeaking) {
  if (!('speechSynthesis' in window)) {
    if (setSpeaking) {
      setSpeaking(true);
      setTimeout(() => setSpeaking(false), 1500);
    }
    return;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN';
  u.rate = profile?.rate || 1.0;
  u.pitch = profile?.pitch || 1.0;
  u.volume = 1.0;
  const voices = speechSynthesis.getVoices();
  const zhVoice = voices.find(v => v.lang && v.lang.toLowerCase() === 'zh-cn') || voices.find(v => v.lang && v.lang.toLowerCase().startsWith('zh')) || voices.find(v => /chinese|mandarin|普通话|中文/i.test(v.name || ''));
  if (zhVoice) u.voice = zhVoice;
  u.onstart = () => setSpeaking && setSpeaking(true);
  u.onend = () => setSpeaking && setSpeaking(false);
  u.onerror = () => setSpeaking && setSpeaking(false);
  speechSynthesis.speak(u);
}
function StageTop({
  v,
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "stage-top"
  }, /*#__PURE__*/React.createElement("button", {
    className: "back",
    onClick: onClose,
    "aria-label": "\u56DE\u5230\u6751\u53E3\uFF0C\u6309 Escape \u4E5F\u53EF\u4EE5\u5173\u95ED"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 6l-6 6 6 6"
  })), "\u56DE\u5230\u6751\u53E3"), /*#__PURE__*/React.createElement("div", {
    className: "center-no"
  }, /*#__PURE__*/React.createElement("span", null, "NO.", v.no), " \xB7 \u6570\u5B57\u6751\u6C11\u6863\u6848"), /*#__PURE__*/React.createElement("div", {
    className: "right"
  }, /*#__PURE__*/React.createElement("span", null, "\u91C7\u96C6 \xB7 ", /*#__PURE__*/React.createElement("b", null, "2026 \xB7 \u6625")), /*#__PURE__*/React.createElement("span", null, "\u58F0\u7EBF \xB7 ", /*#__PURE__*/React.createElement("b", null, v.role.split('·')[0].trim()))));
}
function HeroPortrait({
  v,
  portraitRef,
  hide
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `hero-portrait hero-portrait-${v.id}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "portrait-decor"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ring r1"
  }), /*#__PURE__*/React.createElement("div", {
    className: "ring r2"
  })), /*#__PURE__*/React.createElement("h2", {
    className: "big-name"
  }, v.name, /*#__PURE__*/React.createElement("span", {
    className: "pinyin"
  }, v.pinyin, " \xB7 villager / ", v.no)), /*#__PURE__*/React.createElement("div", {
    className: "portrait-stamp"
  }, v.epithet), /*#__PURE__*/React.createElement("div", {
    className: "portrait-frame",
    ref: portraitRef,
    style: hide ? {
      visibility: 'hidden'
    } : null
  }, /*#__PURE__*/React.createElement(CharImg, {
    v: v,
    width: Math.min(720, Math.floor(window.innerWidth * 0.34)),
    className: "portrait-img"
  })));
}
function DetailColumn({
  v,
  speaking,
  currentLine,
  voiceMark,
  activeMemory,
  onSay,
  onReplay,
  onSelfie,
  onEcho,
  onVisit
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "detail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "detail-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "epithet"
  }, "CITIZEN FILE \xB7 ", v.pinyin.toUpperCase()), /*#__PURE__*/React.createElement("h2", null, v.epithet), /*#__PURE__*/React.createElement("div", {
    className: "plaza"
  }, v.plaza)), /*#__PURE__*/React.createElement("p", {
    className: "bio"
  }, v.bio), /*#__PURE__*/React.createElement(VoicePlayer, {
    v: v,
    speaking: speaking,
    currentLine: currentLine,
    voiceMark: voiceMark,
    onSay: onSay,
    onReplay: onReplay
  }), /*#__PURE__*/React.createElement(MemoryObjectCard, {
    v: v,
    active: activeMemory,
    pulseKey: voiceMark?.key
  }), /*#__PURE__*/React.createElement(VoiceMark, {
    mark: voiceMark
  }), /*#__PURE__*/React.createElement(Actions, {
    v: v,
    onSelfie: onSelfie,
    onEcho: onEcho,
    onVisit: onVisit,
    onReplay: onReplay
  }));
}
function MemoryObjectCard({
  v,
  active,
  pulseKey
}) {
  const memories = v.memories?.length ? v.memories : v.lines.map((line, i) => ({
    item: `${v.name} ${String(i + 1).padStart(2, '0')}`,
    title: line,
    text: v.plaza,
    motif: 'echo'
  }));
  const current = memories[Math.min(active || 0, memories.length - 1)] || memories[0];
  const fragments = memories.slice(0, 5);
  return /*#__PURE__*/React.createElement("section", {
    className: "memory-object source-reveal",
    key: `${v.id}-${active}-${pulseKey || 'rest'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "source-board",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "source-scan"
  }), fragments.map((m, i) => /*#__PURE__*/React.createElement("span", {
    key: `${m.item}-${i}`,
    className: `source-fragment f${i + 1} ${i <= active ? 'revealed' : ''} ${i === active ? 'on' : ''}`
  }, m.item)), /*#__PURE__*/React.createElement("div", {
    className: "source-core"
  }, /*#__PURE__*/React.createElement("span", null, v.name))), /*#__PURE__*/React.createElement("div", {
    className: "memory-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "memory-kicker"
  }, '\u5f62\u8c61\u6765\u6e90', " \xB7 SOURCE ", String((active || 0) + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("h3", null, '\u58f0\u97f3\u663e\u5f71'), /*#__PURE__*/React.createElement("div", {
    className: "memory-title"
  }, current.title), /*#__PURE__*/React.createElement("p", null, current.text), /*#__PURE__*/React.createElement("div", {
    className: "source-caption"
  }, /*#__PURE__*/React.createElement("span", null, current.item), /*#__PURE__*/React.createElement("span", null, '\u4ece\u6751\u5b50\u7684\u6545\u4e8b\u91cc\u88ab\u5524\u51fa'))), /*#__PURE__*/React.createElement("div", {
    className: "memory-index"
  }, memories.map((m, i) => /*#__PURE__*/React.createElement("span", {
    key: `${m.item}-${i}`,
    className: `${i <= active ? 'revealed' : ''} ${i === active ? 'on' : ''}`
  }, String(i + 1).padStart(2, '0')))));
}
function VoicePlayer({
  v,
  speaking,
  currentLine,
  voiceMark,
  onSay,
  onReplay
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "voice-block"
  }, /*#__PURE__*/React.createElement("div", {
    className: `voice ${speaking ? 'playing' : ''}`
  }, /*#__PURE__*/React.createElement("button", {
    className: "play",
    onClick: onReplay,
    "aria-label": "\u518D\u8BF4\u4E00\u904D"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 5v14l11-7z"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "line-line"
  }, "\u300C", currentLine, "\u300D"), /*#__PURE__*/React.createElement("div", {
    className: "line-meta"
  }, speaking ? '· 正在说话 · ' : '点击重播 · ', "\u58F0\u7EBF \xB7 ", v.role.split('·')[0].trim())), /*#__PURE__*/React.createElement(Waveform, {
    speaking: speaking,
    v: v
  })), /*#__PURE__*/React.createElement(VoiceFixed, {
    v: v,
    onSay: onSay,
    speaking: speaking,
    activeLine: voiceMark?.line
  }));
}
function Waveform({
  speaking,
  v
}) {
  const bars = React.useMemo(() => Array.from({
    length: 28
  }, () => ({
    d: 0.6 + Math.random() * 0.8,
    h: 30 + Math.round(Math.random() * 60)
  })), [v.id]);
  return /*#__PURE__*/React.createElement("div", {
    className: "wave"
  }, bars.map((b, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      animationDuration: `${b.d}s`,
      animationDelay: `${i * 0.03}s`,
      height: speaking ? `${b.h}%` : '30%'
    }
  })));
}
function VoiceFixed({
  v,
  onSay,
  speaking,
  activeLine
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "vchat fixed"
  }, /*#__PURE__*/React.createElement("div", {
    className: "vchat-head"
  }, /*#__PURE__*/React.createElement("span", null, "\xB7 \u56FA\u5B9A\u8BED\u97F3 \xB7 \u4E94\u53E5\u53F0\u8BCD \xB7"), /*#__PURE__*/React.createElement("span", {
    className: "pill"
  }, v.lines.length, " LINES")), /*#__PURE__*/React.createElement("div", {
    className: "line-chips"
  }, v.lines.map((line, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    className: `chip ${activeLine && i + 1 <= activeLine ? 'revealed' : ''} ${activeLine === i + 1 ? 'awakened' : ''}`,
    disabled: speaking,
    onClick: () => onSay(line, v.audio?.lines?.[i], i)
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-no"
  }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    className: "chip-text"
  }, line), /*#__PURE__*/React.createElement("span", {
    className: "chip-icon"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    width: "14",
    height: "14"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 5v14l11-7z"
  })))))));
}
function VoiceMark({
  mark
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `voice-mark ${mark ? 'show' : ''}`,
    key: mark?.key || 'resting'
  }, /*#__PURE__*/React.createElement("div", {
    className: "voice-mark-dot"
  }), /*#__PURE__*/React.createElement("div", {
    className: "voice-mark-copy"
  }, /*#__PURE__*/React.createElement("div", {
    className: "voice-mark-title"
  }, mark ? '\u58f0\u97f3\u5df2\u5524\u9192' : '\u8f7b\u70b9\u4e00\u53e5\u58f0\u97f3'), /*#__PURE__*/React.createElement("div", {
    className: "voice-mark-sub"
  }, mark ? `LINE ${String(mark.line).padStart(2, '0')} · ${mark.place}` : 'VOICE MARK')));
}
function VoiceRandom({
  v,
  onSay,
  speaking
}) {
  const [topic, setTopic] = React.useState('');
  const [generating, setGenerating] = React.useState(false);
  const topics = ['打个招呼', '聊聊村子', '说说南洋', '一个秘密', '送我一句话'];
  const generate = async prompt => {
    if (generating || speaking) return;
    setGenerating(true);
    setTopic(prompt);
    const personality = `你是闽南侨乡"金埭村"的数字村民 IP 角色"${v.name}"（${v.epithet}）。住在${v.plaza}。性格：${v.role}。生平：${v.bio}
请用第一人称、口语化简体中文回答用户的话题，只回一句话，不超过 30 个汉字。带点闽南乡土味、不要解释、不要加引号、不要说"作为...""我是..."。直接回话。`;
    try {
      const reply = await window.claude.complete({
        messages: [{
          role: 'user',
          content: `${personality}\n\n话题：${prompt}\n${v.name}的回答：`
        }]
      });
      const cleaned = (reply || '').trim().replace(/^[「『"'']|[」』"'']$/g, '').replace(/\s+/g, '');
      if (cleaned) onSay(cleaned);else onSay(pickRandom(v.lines));
    } catch (e) {
      onSay(pickRandom(v.lines));
    } finally {
      setGenerating(false);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "vchat random"
  }, /*#__PURE__*/React.createElement("div", {
    className: "vchat-head"
  }, /*#__PURE__*/React.createElement("span", null, "\xB7 \u968F\u673A\u8BED\u97F3 \xB7 \u73B0\u573A\u751F\u6210 \xB7"), /*#__PURE__*/React.createElement("span", {
    className: "pill"
  }, "AI \xB7 LIVE")), /*#__PURE__*/React.createElement("div", {
    className: "topic-chips"
  }, topics.map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    className: `chip topic ${topic === t ? 'on' : ''}`,
    disabled: generating || speaking,
    onClick: () => generate(t)
  }, generating && topic === t ? '想一下 …' : t))), /*#__PURE__*/React.createElement("div", {
    className: "vchat-hint"
  }, generating ? `${v.name} 在想 …` : `点一个话题，让 ${v.name} 用他的声音回你一句。`));
}
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function Actions({
  v,
  onSelfie,
  onEcho,
  onVisit,
  onReplay
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `actions ${v.id === 'aoxiaozhi' ? 'has-echo' : ''}`
  }, /*#__PURE__*/React.createElement("button", {
    className: "action",
    onClick: onReplay,
    "aria-label": `\u91cd\u64ad ${v.name} \u7684\u58f0\u97f3`
  }, /*#__PURE__*/React.createElement("div", {
    className: "a-no"
  }, "01"), /*#__PURE__*/React.createElement("div", {
    className: "a-text"
  }, /*#__PURE__*/React.createElement("div", {
    className: "a-label"
  }, '\u518d\u542c\u4e00\u53e5'), /*#__PURE__*/React.createElement("div", {
    className: "a-sub"
  }, "REPLAY VOICE"))), /*#__PURE__*/React.createElement("button", {
    className: "action",
    onClick: onSelfie,
    "aria-label": `\u548c ${v.name} \u5408\u5f71`
  }, /*#__PURE__*/React.createElement("div", {
    className: "a-no"
  }, "02"), /*#__PURE__*/React.createElement("div", {
    className: "a-text"
  }, /*#__PURE__*/React.createElement("div", {
    className: "a-label"
  }, '\u5408\u4e2a\u5f71'), /*#__PURE__*/React.createElement("div", {
    className: "a-sub"
  }, "AR SELFIE"))), /*#__PURE__*/React.createElement("button", {
    className: "action",
    onClick: onVisit,
    "aria-label": `\u67e5\u770b ${v.name} \u7684\u8bb0\u5fc6\u573a\u666f`
  }, /*#__PURE__*/React.createElement("div", {
    className: "a-no"
  }, "03"), /*#__PURE__*/React.createElement("div", {
    className: "a-text"
  }, /*#__PURE__*/React.createElement("div", {
    className: "a-label"
  }, '\u8bb0\u5fc6\u573a\u666f'), /*#__PURE__*/React.createElement("div", {
    className: "a-sub"
  }, "MEMORY SCENE"))), v.id === 'aoxiaozhi' && /*#__PURE__*/React.createElement("button", {
    className: "action",
    onClick: onEcho,
    "aria-label": `\u548c ${v.name} \u8bf4\u4e00\u53e5`
  }, /*#__PURE__*/React.createElement("div", {
    className: "a-no"
  }, "04"), /*#__PURE__*/React.createElement("div", {
    className: "a-text"
  }, /*#__PURE__*/React.createElement("div", {
    className: "a-label"
  }, '\u8ddf\u4ed6\u8bf4\u4e00\u53e5'), /*#__PURE__*/React.createElement("div", {
    className: "a-sub"
  }, "VOICE ECHO"))));
}

/* -----------------------------------------------------------
   Gallery strip - memory scene placeholders for the plaza
   ----------------------------------------------------------- */
function GalleryStrip({
  v,
  galleryRef,
  sceneShots = []
}) {
  const samples = v.gallery?.length ? v.gallery : [{
    label: `${v.plaza} \u00b7 \u6e05\u6668`,
    meta: 'SCENE 01 · MORNING'
  }, {
    label: `${v.plaza} \u00b7 \u96e8\u540e`,
    meta: 'SCENE 02 · AFTER RAIN'
  }, {
    label: `${v.plaza} \u00b7 \u9ec4\u660f`,
    meta: 'SCENE 03 · DUSK'
  }];
  const wallSlots = Array.from({
    length: 3
  }, (_, i) => sceneShots[i] || null);
  return /*#__PURE__*/React.createElement("section", {
    className: "gallery-strip",
    ref: galleryRef
  }, /*#__PURE__*/React.createElement("div", {
    className: "gs-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gs-eyebrow"
  }, '\u73b0\u573a\u7559\u5ff5\u5899 \u00b7 MEMORY WALL \u00b7 ', v.plaza), /*#__PURE__*/React.createElement("h3", null, v.name, '\u7684\u9662\u5b50'), /*#__PURE__*/React.createElement("div", {
    className: "gs-meta"
  }, '\u73b0\u573a\u4e34\u65f6\u7559\u5f71 \u00b7 \u4e0d\u4e0a\u4f20', "\xA0|\xA0", /*#__PURE__*/React.createElement("span", null, sceneShots.length, '\u002f3 \u5f20'), "\xA0|\xA0", /*#__PURE__*/React.createElement("span", null, '\u65b0\u7167\u7247\u4f1a\u8986\u76d6\u6700\u65e9\u7684\u7559\u5f71'))), /*#__PURE__*/React.createElement("div", {
    className: "gs-row memory-wall-row"
  }, samples.map((label, i) => /*#__PURE__*/React.createElement(MemoryWallTile, {
    key: i,
    shot: wallSlots[i],
    index: i,
    v: v,
    sample: label
  })), /*#__PURE__*/React.createElement("div", {
    className: "gs-tile gs-tile-quote wall-extra"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gs-q-mark"
  }, "\u201C"), /*#__PURE__*/React.createElement("div", {
    className: "gs-q-text"
  }, v.signature), /*#__PURE__*/React.createElement("div", {
    className: "gs-q-sig"
  }, "\u2014 ", v.name))));
}
function MemoryWallTile({
  shot,
  index,
  v,
  sample
}) {
  const label = shot ? `${v.name} \u00b7 \u73b0\u573a\u7559\u5f71` : sample?.label || `${v.plaza} \u00b7 \u7b49\u5f85\u7559\u5f71`;
  return /*#__PURE__*/React.createElement("div", {
    className: `gs-tile memory-wall-tile ${shot ? 'has-shot' : 'empty-shot'}`
  }, shot ? /*#__PURE__*/React.createElement("img", {
    className: "wall-shot",
    src: shot.src,
    alt: label
  }) : /*#__PURE__*/React.createElement("div", {
    className: "wall-empty"
  }, /*#__PURE__*/React.createElement("span", null, '\u7b49\u5f85\u5408\u5f71')), /*#__PURE__*/React.createElement("div", {
    className: "wall-pin"
  }), /*#__PURE__*/React.createElement("div", {
    className: "gs-frame"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gs-no"
  }, String(index + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("div", {
    className: "gs-label"
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "gs-coord"
  }, shot ? '\u521a\u521a\u7559\u4e0b \u00b7 TEMPORARY MEMORY' : '\u62cd\u4e00\u5f20\u5408\u5f71\uff0c\u8d34\u5230\u8fd9\u91cc')));
}
function GalleryTile({
  item,
  index,
  plaza
}) {
  const [missing, setMissing] = React.useState(false);
  const label = typeof item === 'string' ? item : item.label;
  const src = typeof item === 'string' ? null : item.src;
  const meta = typeof item === 'string' ? null : item.meta;
  return /*#__PURE__*/React.createElement("div", {
    className: `gs-tile ${src && !missing ? 'has-photo' : 'missing-photo'}`
  }, src && !missing ? /*#__PURE__*/React.createElement("img", {
    className: "gs-photo",
    src: src,
    alt: label,
    onError: () => setMissing(true)
  }) : /*#__PURE__*/React.createElement("div", {
    className: "gs-art"
  }), /*#__PURE__*/React.createElement("div", {
    className: "gs-frame"
  }, /*#__PURE__*/React.createElement("div", {
    className: "gs-no"
  }, String(index + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("div", {
    className: "gs-label"
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "gs-coord"
  }, missing ? '照片待放入 · ' : '', meta || `${plaza} · 2026.${String(3 + index).padStart(2, '0')}`)));
}

/* -----------------------------------------------------------
   Stage navigation arrows
   ----------------------------------------------------------- */
function StageNav({
  onPrev,
  onNext
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "stage-nav"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onPrev,
    "aria-label": "\u4E0A\u4E00\u4F4D"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M15 6l-6 6 6 6"
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: onNext,
    "aria-label": "\u4E0B\u4E00\u4F4D"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 6l6 6-6 6"
  }))));
}
function EchoBooth({
  v,
  onClose
}) {
  const [status, setStatus] = React.useState('\u6b63\u5728\u542c');
  const [level, setLevel] = React.useState(0);
  const [heard, setHeard] = React.useState(false);
  const [mode, setMode] = React.useState('listening');
  const [reaction, setReaction] = React.useState('spring');
  const [reply, setReply] = React.useState('\u8bf4\u4e00\u53e5\uff0c\u9ccc\u5c0f\u53ea\u4f1a\u7acb\u523b\u6709\u53cd\u5e94\u3002');
  const lastHit = React.useRef(0);
  const rafRef = React.useRef(null);
  const cleanupRef = React.useRef(null);
  const beepCtxRef = React.useRef(null);
  const recorderRef = React.useRef(null);
  const chunksRef = React.useRef([]);
  const busyRef = React.useRef(false);
  const playbackUrlRef = React.useRef(null);
  const replies = ['\u563f\u563f\uff01\u5c4b\u9876\u6536\u5230\u4f60\u7684\u58f0\u97f3\u5566\uff01', '\u5927\u58f0\u70b9\uff0c\u98ce\u90fd\u88ab\u4f60\u5439\u9192\u4e86\uff01', '\u542c\u5230\u5566\uff0c\u6ef4\u6c34\u517d\u70b9\u5934\uff01', '\u54c7\uff0c\u4f60\u8bf4\u8bdd\u6bd4\u5c4b\u9876\u7684\u98ce\u8fd8\u5feb\uff01'];
  const reactions = ['spring', 'pixel', 'spark', 'dizzy', 'mini'];
  const playRecordedEcho = blob => {
    if (!blob || blob.size < 1200) {
      busyRef.current = false;
      setMode('listening');
      setStatus('\u8bf7\u76f4\u63a5\u5bf9\u7740\u5c4f\u5e55\u8bf4\u8bdd');
      return;
    }
    if (playbackUrlRef.current) URL.revokeObjectURL(playbackUrlRef.current);
    const url = URL.createObjectURL(blob);
    playbackUrlRef.current = url;
    const audio = new Audio(url);
    audio.playbackRate = 1.55;
    audio.preservesPitch = false;
    audio.mozPreservesPitch = false;
    audio.webkitPreservesPitch = false;
    setMode('playing');
    setStatus('\u9ccc\u5c0f\u53ea\u5728\u5b66\u4f60\u8bf4\u8bdd');
    setHeard(true);
    audio.onended = () => {
      setHeard(false);
      setMode('listening');
      setStatus('\u8bf7\u76f4\u63a5\u5bf9\u7740\u5c4f\u5e55\u8bf4\u8bdd');
      setTimeout(() => {
        busyRef.current = false;
      }, 650);
    };
    audio.onerror = audio.onended;
    audio.play().catch(() => {
      setHeard(false);
      setMode('listening');
      busyRef.current = false;
    });
  };
  const startEchoRecording = stream => {
    if (busyRef.current || !window.MediaRecorder) return;
    busyRef.current = true;
    chunksRef.current = [];
    setMode('recording');
    setReaction(reactions[Math.floor(Math.random() * reactions.length)]);
    setHeard(true);
    setStatus('\u6b63\u5728\u8bb0\u4f60\u8bf4\u7684\u8bdd');
    setReply(replies[Math.floor(Math.random() * replies.length)]);
    playEchoBeep(beepCtxRef);
    try {
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      recorder.ondataavailable = e => {
        if (e.data && e.data.size) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || 'audio/webm'
        });
        playRecordedEcho(blob);
      };
      recorder.start();
      setTimeout(() => {
        if (recorder.state === 'recording') recorder.stop();
      }, 1800);
    } catch (e) {
      busyRef.current = false;
      setMode('listening');
      setStatus('\u8fd9\u4e2a\u6d4f\u89c8\u5668\u4e0d\u652f\u6301\u5f55\u97f3\u590d\u8bfb');
    }
  };
  React.useEffect(() => {
    let active = true;
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: false
        });
        if (!active) {
          stream.getTracks().forEach(t => t.stop());
          return;
        }
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        const source = ctx.createMediaStreamSource(stream);
        source.connect(analyser);
        const data = new Uint8Array(analyser.fftSize);
        const tick = () => {
          analyser.getByteTimeDomainData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i += 1) {
            const d = (data[i] - 128) / 128;
            sum += d * d;
          }
          const rms = Math.sqrt(sum / data.length);
          const nextLevel = Math.min(1, rms * 8);
          setLevel(nextLevel);
          const now = Date.now();
          if (nextLevel > 0.18 && now - lastHit.current > 1200 && !busyRef.current) {
            lastHit.current = now;
            setHeard(true);
            setStatus('\u542c\u5230\u4e86');
            setReply(replies[Math.floor(Math.random() * replies.length)]);
            startEchoRecording(stream);
          }
          rafRef.current = requestAnimationFrame(tick);
        };
        setStatus('\u8bf7\u76f4\u63a5\u5bf9\u7740\u5c4f\u5e55\u8bf4\u8bdd');
        tick();
        cleanupRef.current = () => {
          cancelAnimationFrame(rafRef.current);
          if (recorderRef.current?.state === 'recording') recorderRef.current.stop();
          if (playbackUrlRef.current) URL.revokeObjectURL(playbackUrlRef.current);
          stream.getTracks().forEach(t => t.stop());
          ctx.close?.();
        };
      } catch (e) {
        setStatus('\u9ea6\u514b\u98ce\u6ca1\u6709\u6388\u6743');
        setReply('\u70b9\u51fb\u5730\u5740\u680f\u9644\u8fd1\u7684\u9ea6\u514b\u98ce\u6743\u9650\uff0c\u5141\u8bb8\u540e\u518d\u8bd5\u3002');
      }
    })();
    return () => {
      active = false;
      cleanupRef.current && cleanupRef.current();
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "echo-booth",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: `echo-card ${heard ? 'heard' : ''} ${mode} reaction-${reaction}`,
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("button", {
    className: "echo-close",
    onClick: onClose,
    "aria-label": "\\u5173\\u95ed"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6l-12 12"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "echo-stage"
  }, /*#__PURE__*/React.createElement("div", {
    className: "echo-rings",
    style: {
      '--level': level
    }
  }), /*#__PURE__*/React.createElement(CharImg, {
    v: v,
    width: 320,
    className: "echo-char"
  }), /*#__PURE__*/React.createElement("div", {
    className: "echo-reaction-tag"
  }, reaction.toUpperCase())), /*#__PURE__*/React.createElement("div", {
    className: "echo-copy"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, '\u9ccc\u5c0f\u53ea \u00b7 VOICE ECHO'), /*#__PURE__*/React.createElement("h3", null, '\u5bf9\u4ed6\u8bf4\u4e00\u53e5'), /*#__PURE__*/React.createElement("p", null, mode === 'recording' ? '\u6211\u5728\u542c\uff0c\u7b49\u4e00\u4e0b\u5c31\u5b66\u4f60\u8bf4\u3002' : reply), /*#__PURE__*/React.createElement("div", {
    className: "echo-meter"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: `${Math.round(level * 100)}%`
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "echo-status"
  }, status))));
}
function playEchoBeep(ctxRef) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = ctxRef.current || new AudioCtx();
    ctxRef.current = ctx;
    ctx.resume?.();
    const now = ctx.currentTime;
    [0, 0.11, 0.22].forEach((offset, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime([620, 820, 1040][i], now + offset);
      osc.frequency.exponentialRampToValueAtTime([760, 980, 1260][i], now + offset + 0.08);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2600, now + offset);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.16, now + offset + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.12);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.14);
    });
  } catch (e) {}
}

/* -----------------------------------------------------------
   Selfie modal — real webcam AR composite
   ----------------------------------------------------------- */
function SelfieModal({
  v,
  onClose,
  onCapture
}) {
  const videoRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const charRef = React.useRef(null);
  const [stream, setStream] = React.useState(null);
  const [error, setError] = React.useState(null);
  const [snap, setSnap] = React.useState(null); // dataURL of the captured shot
  const [pos, setPos] = React.useState({
    x: 62,
    y: 58
  });
  const dragRef = React.useRef(null);
  const [scale, setScale] = React.useState(0.7);
  const [mirror, setMirror] = React.useState(true);
  const [flash, setFlash] = React.useState(false);

  // request webcam — keep stream alive across snap/retake
  React.useEffect(() => {
    let active = true;
    let s = null;
    (async () => {
      try {
        s = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: {
              ideal: 1280
            },
            height: {
              ideal: 960
            }
          },
          audio: false
        });
        if (!active) {
          s.getTracks().forEach(t => t.stop());
          return;
        }
        setStream(s);
      } catch (e) {
        setError(e?.message || '摄像头不可用 — 浏览器可能拒绝了授权。');
      }
    })();
    return () => {
      active = false;
      if (s) s.getTracks().forEach(t => t.stop());
    };
  }, []);

  // (re)attach stream when video element mounts and when stream becomes available
  React.useEffect(() => {
    if (videoRef.current && stream) {
      if (videoRef.current.srcObject !== stream) {
        videoRef.current.srcObject = stream;
        // ensure it plays after re-attachment
        videoRef.current.play().catch(() => {});
      }
    }
  }, [stream, snap]);
  const moveCharacter = React.useCallback((clientX, clientY) => {
    const frame = videoRef.current?.parentElement;
    if (!frame) return;
    const r = frame.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, (clientX - r.left) / r.width * 100));
    const y = Math.max(12, Math.min(96, (clientY - r.top) / r.height * 100));
    setPos({
      x,
      y
    });
  }, []);
  const startDrag = e => {
    if (snap) return;
    e.preventDefault();
    dragRef.current = e.pointerId;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    moveCharacter(e.clientX, e.clientY);
  };
  const onDrag = e => {
    if (dragRef.current !== e.pointerId) return;
    moveCharacter(e.clientX, e.clientY);
  };
  const endDrag = e => {
    if (dragRef.current !== e.pointerId) return;
    dragRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };
  const takeShot = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const vw = video.videoWidth,
      vh = video.videoHeight;
    if (!vw || !vh) return;

    // The preview frame is 4:5 with object-fit: cover. Match the captured image
    // to what the user actually sees by cropping the video feed to the same aspect.
    const FRAME_ASPECT = 4 / 5; // w / h
    const videoAspect = vw / vh;
    let sx = 0,
      sy = 0,
      sw = vw,
      sh = vh;
    if (videoAspect > FRAME_ASPECT) {
      // video is wider → crop sides
      sw = vh * FRAME_ASPECT;
      sx = (vw - sw) / 2;
    } else {
      // video is taller → crop top/bottom
      sh = vw / FRAME_ASPECT;
      sy = (vh - sh) / 2;
    }

    // output canvas matches the visible (cropped) aspect at a comfortable resolution
    const W = Math.round(sw);
    const H = Math.round(sh);
    const c = canvasRef.current;
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');

    // draw the cropped video region
    ctx.save();
    if (mirror) {
      ctx.translate(W, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, W, H);
    ctx.restore();

    // overlay character — exactly match preview sizing:
    // width = scale * frame width, anchored to bottom with 4% horizontal margin
    const img = charRef.current;
    if (img && img.complete && img.naturalWidth) {
      const targetW = W * scale;
      const aspect = img.naturalHeight / img.naturalWidth;
      const targetH = targetW * aspect;
      const x = W * pos.x / 100 - targetW / 2;
      const y = H * pos.y / 100 - targetH / 2;
      // drop shadow to match the .selfie-char-live preview filter
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = Math.round(W * 0.04);
      ctx.shadowOffsetY = Math.round(W * 0.03);
      ctx.drawImage(img, x, y, targetW, targetH);
      ctx.restore();
    }

    // watermark
    ctx.font = '600 ' + Math.round(H * 0.028) + 'px "Noto Serif SC", serif';
    ctx.fillStyle = 'rgba(255,253,246,0.92)';
    ctx.textBaseline = 'top';
    ctx.fillText(`金埭村 · 数字村民 · ${v.name}`, W * 0.03, H * 0.03);
    const shot = c.toDataURL('image/png');
    setSnap(shot);
    onCapture && onCapture(shot);
    setFlash(true);
    setTimeout(() => setFlash(false), 500);
  };
  const retake = () => setSnap(null);
  const download = () => {
    if (!snap) return;
    const a = document.createElement('a');
    a.href = snap;
    a.download = `${v.name}_合影_${Date.now()}.png`;
    a.click();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "selfie",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "selfie-card",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "selfie-cam"
  }, /*#__PURE__*/React.createElement("video", {
    ref: videoRef,
    autoPlay: true,
    playsInline: true,
    muted: true,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transform: mirror ? 'scaleX(-1)' : 'none',
      display: snap ? 'none' : 'block'
    }
  }), snap && /*#__PURE__*/React.createElement("img", {
    src: snap,
    alt: "\u5408\u5F71",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), !snap && /*#__PURE__*/React.createElement("div", {
    className: "selfie-char-live draggable",
    style: {
      width: `${Math.round(scale * 100)}%`,
      left: `${pos.x}%`,
      top: `${pos.y}%`
    },
    onPointerDown: startDrag,
    onPointerMove: onDrag,
    onPointerUp: endDrag,
    onPointerCancel: endDrag
  }, v.src ? /*#__PURE__*/React.createElement("img", {
    ref: charRef,
    src: v.src,
    alt: v.name,
    crossOrigin: "anonymous"
  }) : /*#__PURE__*/React.createElement(CharImg, {
    v: v,
    width: 260,
    dropShadow: true
  })), snap && v.src && /*#__PURE__*/React.createElement("img", {
    ref: charRef,
    src: v.src,
    alt: "",
    style: {
      display: 'none'
    },
    crossOrigin: "anonymous"
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid-corner tl"
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid-corner tr"
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid-corner bl"
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid-corner br"
  }), !snap && /*#__PURE__*/React.createElement("div", {
    className: "rec"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " LIVE \xB7 ", v.name), snap && /*#__PURE__*/React.createElement("div", {
    className: "rec done"
  }, "\u2713 SNAPPED"), flash && /*#__PURE__*/React.createElement("div", {
    className: "flash"
  }), error && /*#__PURE__*/React.createElement("div", {
    className: "cam-error"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ce-eye"
  }, "\u2298"), /*#__PURE__*/React.createElement("div", {
    className: "ce-msg"
  }, error), /*#__PURE__*/React.createElement("div", {
    className: "ce-hint"
  }, "\u9700\u8981\u5141\u8BB8\u6D4F\u89C8\u5668\u8BBF\u95EE\u6444\u50CF\u5934\u3002\u53EF\u5728\u5730\u5740\u680F\u5DE6\u4FA7\u91CD\u65B0\u6388\u6743\u3002"))), /*#__PURE__*/React.createElement("div", {
    className: "selfie-r"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow"
  }, "AR \u5408\u5F71 \xB7 \u6444\u50CF\u5934"), /*#__PURE__*/React.createElement("h3", null, snap ? `你和 ${v.name}` : `和 ${v.name} 拍一张`), /*#__PURE__*/React.createElement("p", null, snap ? '保存这张照片，或者重新拍。' : `站对位置，把 ${v.name} 拉到合适大小。准备好就按快门。`), !snap && !error && /*#__PURE__*/React.createElement("div", {
    className: "selfie-ctrls"
  }, /*#__PURE__*/React.createElement("div", {
    className: "drag-hint"
  }, '\u76f4\u63a5\u62d6\u52a8\u89d2\u8272\uff0c\u653e\u5230\u4f60\u4eec\u8eab\u8fb9\u3002'), /*#__PURE__*/React.createElement("div", {
    className: "ctrl-row"
  }, /*#__PURE__*/React.createElement("label", null, "\u5927\u5C0F"), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "0.4",
    max: "1.0",
    step: "0.05",
    value: scale,
    onChange: e => setScale(parseFloat(e.target.value))
  })), /*#__PURE__*/React.createElement("div", {
    className: "ctrl-row"
  }, /*#__PURE__*/React.createElement("label", null, "\u955C\u50CF"), /*#__PURE__*/React.createElement("button", {
    className: `mirror-tog ${mirror ? 'on' : ''}`,
    onClick: () => setMirror(m => !m)
  }, mirror ? '已开' : '关闭'))), /*#__PURE__*/React.createElement("div", {
    className: "selfie-snap"
  }, !snap && /*#__PURE__*/React.createElement("button", {
    className: "snap-btn",
    onClick: takeShot,
    disabled: !stream || !!error
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "13",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 8h4l2-3h6l2 3h4v11H3z"
  })), "\u5494\u5693 \xB7 \u62CD\u4E00\u5F20"), snap && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "snap-btn",
    onClick: download
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
  })), "\u4FDD\u5B58\u5230\u7535\u8111"), /*#__PURE__*/React.createElement("button", {
    className: "retake-btn",
    onClick: retake
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"
  })), "\u91CD\u62CD")), /*#__PURE__*/React.createElement("button", {
    className: "selfie-close",
    onClick: onClose,
    "aria-label": "\u5173\u95ED"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    style: {
      width: 18,
      height: 18
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6l-12 12"
  }))))), /*#__PURE__*/React.createElement("canvas", {
    ref: canvasRef,
    style: {
      display: 'none'
    }
  })));
}
window.Stage = Stage;