(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:0.22;";
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン$#@%&*";
  const fontSize = 14;
  let columns = 0;
  let drops = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const nextCols = Math.ceil(canvas.width / fontSize);
    drops = Array.from({ length: nextCols }, (_, i) => drops[i] ?? Math.random() * -50);
    columns = nextCols;
  }

  resize();
  window.addEventListener("resize", resize);

  let last = 0;
  const fps = 20;

  function draw(now) {
    requestAnimationFrame(draw);
    if (document.hidden || now - last < 1000 / fps) return;
    last = now;

    ctx.fillStyle = "rgba(10, 12, 16, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#3fb950";
    ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

    for (let i = 0; i < columns; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  requestAnimationFrame(draw);
})();
