// CharImg — renders a character either from an individual PNG (preferred) or
// from the sprite sheet via a bbox. Falls back gracefully so we can mix.

function CharImg({
  v,
  width,
  style = {},
  className = '',
  dropShadow = true
}) {
  // case 1: individual transparent PNG
  if (v.src) {
    return /*#__PURE__*/React.createElement("img", {
      src: v.src,
      alt: v.name,
      className: `charimg ${className}`,
      style: {
        width: `${width}px`,
        height: 'auto',
        display: 'block',
        objectFit: 'contain',
        filter: dropShadow ? 'drop-shadow(0 14px 18px rgba(26,26,42,0.32))' : 'none',
        ...style
      }
    });
  }

  // case 2: sprite + bbox
  const sprite = window.SPRITE;
  const [x1, y1, x2, y2] = v.bbox;
  const bw = x2 - x1,
    bh = y2 - y1;
  const scale = width / bw;
  const displayH = bh * scale;
  return /*#__PURE__*/React.createElement("div", {
    className: `charimg ${className}`,
    style: {
      width: `${width}px`,
      height: `${displayH}px`,
      backgroundImage: `url(${sprite.src})`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: `${sprite.w * scale}px ${sprite.h * scale}px`,
      backgroundPosition: `${-x1 * scale}px ${-y1 * scale}px`,
      filter: dropShadow ? `drop-shadow(0 ${Math.round(displayH * 0.05)}px ${Math.round(displayH * 0.08)}px rgba(26,26,42,0.32))` : 'none',
      ...style
    },
    role: "img",
    "aria-label": v.name
  });
}
window.CharImg = CharImg;