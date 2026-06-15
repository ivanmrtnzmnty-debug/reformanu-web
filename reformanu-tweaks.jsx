const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "acento": ["#ffc923", "#ffc923", "#ffc923"],
  "radio": 10,
  "marco": true,
  "cta": "Amarillo marca"
}/*EDITMODE-END*/;

const MARCA_PAL = ["#ffc923", "#ffc923", "#ffc923"];

function TweaksApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const root = document.documentElement;
    const pal = Array.isArray(t.acento) ? t.acento : TWEAK_DEFAULTS.acento;
    root.style.setProperty('--gold-hi', pal[0]);
    root.style.setProperty('--gold-mid', pal[1]);
    root.style.setProperty('--gold-lo', pal[2]);
    const btnPal = t.cta === 'Amarillo marca' ? MARCA_PAL : pal;
    root.style.setProperty('--gold-btn-hi', btnPal[0]);
    root.style.setProperty('--gold-btn-mid', btnPal[1]);
    root.style.setProperty('--gold-btn-lo', btnPal[2]);
    root.style.setProperty('--btn-radius', t.radio >= 28 ? '999px' : t.radio + 'px');
    root.dataset.frame = t.marco ? 'on' : 'off';
  }, [t]);

  return (
    <TweaksPanel>
      <TweakSection label="Botones" />
      <TweakColor
        label="Acento"
        value={t.acento}
        options={[
          ["#ffc923", "#ffc923", "#ffc923"],
          ["#ffd75e", "#ffc923", "#edb40f"],
          ["#f7e08a", "#eccb5a", "#cfa733"]
        ]}
        onChange={(v) => setTweak('acento', v)}
      />
      <TweakRadio
        label="Botones CTA"
        value={t.cta}
        options={["Mismo acento", "Amarillo marca"]}
        onChange={(v) => setTweak('cta', v)}
      />
      <TweakSlider
        label="Radio de esquinas"
        value={t.radio}
        min={4}
        max={28}
        step={2}
        unit="px"
        onChange={(v) => setTweak('radio', v)}
      />
      <TweakToggle
        label="Marco dorado en CTA"
        value={t.marco}
        onChange={(v) => setTweak('marco', v)}
      />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<TweaksApp />);
