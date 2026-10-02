const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return '';
  }
};

/** Browser + phone mock-up composition for a project's screenshots. */
export default function ProjectVisual({ project, eager = false }) {
  const { images, theme, live, name } = project;
  const loading = eager ? 'eager' : 'lazy';
  const phonesOnly = !images.desktop;

  return (
    <div
      className={`pv ${phonesOnly ? 'pv--phones' : ''}`}
      style={{ '--pv-bg': theme.bg, '--pv-accent': theme.accent, '--pv-glow': theme.glow }}
    >
      <div className="pv-glow" aria-hidden="true" />
      <div className="pv-grid" aria-hidden="true" />

      {images.desktop && (
        <div className="pv-browser pv-layer" data-depth="1">
          <div className="pv-bar" aria-hidden="true">
            <span className="pv-dots"><i /><i /><i /></span>
            <span className="pv-url">{hostOf(live)}</span>
          </div>
          <img
            src={images.desktop}
            alt={`${name} — desktop screenshot`}
            width="1280"
            height="800"
            loading={loading}
            decoding="async"
          />
        </div>
      )}

      {images.mobile && (
        <div className="pv-phone pv-layer" data-depth="2">
          <img
            src={images.mobile}
            alt={`${name} — mobile screenshot`}
            width="540"
            height="1170"
            loading={loading}
            decoding="async"
          />
        </div>
      )}

      {images.mobileAlt && (
        <div className="pv-phone pv-phone--alt pv-layer" data-depth="1.4">
          <img
            src={images.mobileAlt}
            alt={`${name} — product listing on mobile`}
            width="540"
            height="1170"
            loading={loading}
            decoding="async"
          />
        </div>
      )}
    </div>
  );
}
