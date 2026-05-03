// Resitory — App entry + Tweaks panel
const { useState: useS3, useEffect: useE3 } = React;

function App() {
  const [tweaks, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "theme": "light",
    "lang": "en"
  }/*EDITMODE-END*/);

  useE3(() => {
    document.documentElement.setAttribute('data-theme', tweaks.theme);
  }, [tweaks.theme]);

  useE3(() => {
    const handler = (e) => setTweak('lang', e.detail);
    window.addEventListener('resitory:setlang', handler);
    return () => window.removeEventListener('resitory:setlang', handler);
  }, []);

  const setTheme = (v) => setTweak('theme', v);

  return (
    <LangContext.Provider value={tweaks.lang}>
      <Header theme={tweaks.theme} setTheme={setTheme} />
      <main>
        <Hero />
        <Features />
        <Social />
        <Pricing />
        <CTA />
      </main>
      <Footer />
      <ResitoryTweaks tweaks={tweaks} setTweak={setTweak} />
    </LangContext.Provider>
  );
}

function ResitoryTweaks({ tweaks, setTweak }) {
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Language / Bahasa">
        <TweakRadio
          label="Language"
          value={tweaks.lang}
          onChange={(v) => setTweak('lang', v)}
          options={[
            { value: 'en', label: 'English' },
            { value: 'ms', label: 'Bahasa Malaysia' },
          ]}
        />
      </TweakSection>
      <TweakSection title="Appearance">
        <TweakRadio
          label="Theme"
          value={tweaks.theme}
          onChange={(v) => setTweak('theme', v)}
          options={[
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
