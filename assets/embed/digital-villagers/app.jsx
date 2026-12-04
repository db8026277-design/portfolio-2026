// 金埭村 · root app — routing between Home and Stage, plus tweak panel wiring

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "tone": "warm",
  "autoVoice": true,
  "showTicker": true
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [open, setOpen] = React.useState(null); // { id, origin }
  const [expoMode, setExpoMode] = React.useState(false);

  // apply tone palette to :root
  React.useEffect(() => {
    const palettes = {
      warm:    { paper: '#F4ECDC', paper2: '#EDE1C9', ink: '#1A1A2A' },
      modern:  { paper: '#F2F2F0', paper2: '#E7E7E3', ink: '#111114' },
      museum:  { paper: '#1A1A22', paper2: '#23232E', ink: '#F4ECDC' },
      playful: { paper: '#FFF6E8', paper2: '#FCE9C7', ink: '#2A1A0E' },
    };
    const p = palettes[t.tone] || palettes.warm;
    const r = document.documentElement;
    r.style.setProperty('--paper', p.paper);
    r.style.setProperty('--paper-2', p.paper2);
    r.style.setProperty('--ink', p.ink);
    if (t.tone === 'museum') {
      r.style.setProperty('--ink-2', '#D8D2BE');
      r.style.setProperty('--ink-3', '#999384');
      r.style.setProperty('--rule', 'rgba(244,236,220,0.15)');
      r.style.setProperty('--rule-strong', 'rgba(244,236,220,0.45)');
    } else {
      r.style.removeProperty('--ink-2');
      r.style.removeProperty('--ink-3');
      r.style.removeProperty('--rule');
      r.style.removeProperty('--rule-strong');
    }
  }, [t.tone]);

  // make sure Chinese voices have a chance to load
  React.useEffect(() => {
    if ('speechSynthesis' in window) {
      speechSynthesis.getVoices();
      const onVoices = () => {};
      speechSynthesis.addEventListener('voiceschanged', onVoices);
      return () => speechSynthesis.removeEventListener('voiceschanged', onVoices);
    }
  }, []);

  const openId = (id, origin) => setOpen({ id, origin });
  const close = () => setOpen(null);

  const current = open ? window.VILLAGERS.find((v) => v.id === open.id) : null;
  const currentIdx = current ? window.VILLAGERS.indexOf(current) : -1;
  const prev = () => {
    const i = (currentIdx - 1 + window.VILLAGERS.length) % window.VILLAGERS.length;
    setOpen({ id: window.VILLAGERS[i].id, origin: { x: window.innerWidth * 0.2, y: window.innerHeight * 0.5 } });
  };
  const next = () => {
    const i = (currentIdx + 1) % window.VILLAGERS.length;
    setOpen({ id: window.VILLAGERS[i].id, origin: { x: window.innerWidth * 0.8, y: window.innerHeight * 0.5 } });
  };

  // hide marquee via class
  React.useEffect(() => {
    document.body.classList.toggle('no-ticker', !t.showTicker);
  }, [t.showTicker]);

  React.useEffect(() => {
    document.body.classList.toggle('expo-mode', expoMode);
  }, [expoMode]);

  React.useEffect(() => {
    const onFullscreen = () => setExpoMode(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => document.removeEventListener('fullscreenchange', onFullscreen);
  }, []);

  const toggleExpoMode = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
        setExpoMode(true);
      } else {
        await document.exitFullscreen?.();
        setExpoMode(false);
      }
    } catch (e) {
      setExpoMode((v) => !v);
    }
  };

  return (
    <>
      <button
        className={`expo-toggle ${expoMode ? 'on' : ''}`}
        onClick={toggleExpoMode}
        aria-label={expoMode ? '\u9000\u51fa\u5c55\u9648\u6a21\u5f0f' : '\u8fdb\u5165\u5c55\u9648\u6a21\u5f0f'}
      >
        <span>{expoMode ? '\u9000\u51fa\u5c55\u9648' : '\u5c55\u9648\u6a21\u5f0f'}</span>
        <b>{expoMode ? 'EXIT' : 'FULL'}</b>
      </button>
      <Home onOpen={openId} />
      {current && (
        <Stage
          key={current.id}
          villager={current}
          origin={open.origin}
          onClose={close}
          onPrev={prev}
          onNext={next}
          autoVoice={t.autoVoice}
        />
      )}
      {/* spotlight reverted */}
      <TweaksPanel title="Tweaks · 数字村民">
        <TweakSection label="整体气质" />
        <TweakRadio
          label="基调"
          value={t.tone}
          options={[
            { value: 'warm',    label: '怀旧' },
            { value: 'modern',  label: '现代' },
            { value: 'museum',  label: '夜场' },
            { value: 'playful', label: '俏皮' },
          ]}
          onChange={(v) => setTweak('tone', v)}
        />
        <TweakSection label="互动" />
        <TweakToggle
          label="打开角色时自动播放"
          value={t.autoVoice}
          onChange={(v) => setTweak('autoVoice', v)}
        />
        <TweakToggle
          label="底部走马灯"
          value={t.showTicker}
          onChange={(v) => setTweak('showTicker', v)}
        />
      </TweaksPanel>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('app'));
root.render(<App />);
