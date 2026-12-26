/* Laboratório de posições: mede ângulos do corpo pela câmera com MediaPipe Pose Landmarker.
   Carregado só quando a tela é aberta. O vídeo é processado no aparelho e nunca é enviado. */
const VERSION = "1.5.0";
const LIB = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${VERSION}`;
const MODEL = "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";

export const HOLD_MS = 2000;
export const POSES = ["handstand", "split", "lsit", "scale"];

const angle = (a, b, c) => { // ângulo em b, 0–180
  const r = Math.abs(Math.atan2(a.y - b.y, a.x - b.x) - Math.atan2(c.y - b.y, c.x - b.x)) * 180 / Math.PI;
  return r > 180 ? 360 - r : r;
};
const tilt = (a, b) => Math.abs(Math.atan2(b.x - a.x, b.y - a.y)) * 180 / Math.PI; // 0 = b exatamente abaixo de a
const seen = (...p) => p.every((q) => (q.visibility ?? 1) > .4);

/* Desvio (graus) de cada item da posição. Pontos em pixels; y cresce para baixo. null = corpo não visível. */
export function measure(pose, p) {
  const side = [0, 1].map((i) => ({ sh: p[11 + i], wr: p[15 + i], hip: p[23 + i], knee: p[25 + i], ank: p[27 + i] }));
  const vis = (s) => Object.values(s).reduce((n, q) => n + (q.visibility ?? 1), 0);
  const s = vis(side[0]) >= vis(side[1]) ? side[0] : side[1]; // lado mais visível, para filmagem de perfil
  const straight = (a, b, c) => 180 - angle(a, b, c);
  if (pose === "handstand") {
    if (!seen(s.sh, s.wr, s.hip, s.knee, s.ank)) return null;
    return { shoulders: straight(s.wr, s.sh, s.hip), hips: straight(s.sh, s.hip, s.knee), knees: straight(s.hip, s.knee, s.ank), vertical: tilt(s.ank, s.wr) };
  }
  if (pose === "lsit") {
    if (!seen(s.sh, s.hip, s.knee, s.ank)) return null;
    return { hips: Math.abs(90 - angle(s.sh, s.hip, s.ank)), knees: straight(s.hip, s.knee, s.ank), vertical: tilt(s.sh, s.hip) };
  }
  const [l, r] = side;
  if (!seen(l.hip, r.hip, l.knee, r.knee, l.ank, r.ank)) return null;
  const mid = { x: (l.hip.x + r.hip.x) / 2, y: (l.hip.y + r.hip.y) / 2 };
  const knees = Math.max(straight(l.hip, l.knee, l.ank), straight(r.hip, r.knee, r.ank));
  if (pose === "split") return { opening: 180 - angle(l.ank, mid, r.ank), knees };
  const [low, high] = l.ank.y > r.ank.y ? [l, r] : [r, l]; // equilíbrio: perna de apoio é a mais baixa
  return { opening: Math.max(0, 90 - angle(low.ank, mid, high.ank)), knees, vertical: tilt(mid, low.ank) };
}
/* Faixas inspiradas no desvio angular de posições estáticas do Código GAM (5°–20°, 20°–45°, acima de 45° não reconhece),
   com margem maior no início por causa da imprecisão da câmera. */
export function deduction(dev) { return dev > 45 ? null : dev > 20 ? .3 : dev > 10 ? .1 : 0; }
export function judge(devs) {
  if (!devs) return { ok: false, visible: false, items: [], score: 0 };
  const items = Object.entries(devs).map(([key, dev]) => ({ key, dev, ded: deduction(dev) }));
  const ok = items.every((i) => i.ded !== null);
  return { ok, visible: true, items, score: ok ? Math.round((10 - items.reduce((n, i) => n + i.ded, 0)) * 10) / 10 : 0 };
}
/* Acumula o tempo de fixação. Tolera falhas curtas de detecção; a nota é a média do período. */
export function holder(gapMs = 250) {
  let start = 0, last = 0, sum = 0, n = 0;
  return (res, now) => {
    if (res.ok) { if (!start || now - last > gapMs) { start = now; sum = n = 0; } last = now; sum += res.score; n++; }
    else if (start && now - last > gapMs) start = 0;
    return start ? { ms: last - start, score: Math.round(sum / n * 10) / 10 } : { ms: 0, score: 0 };
  };
}

let landmarkerPromise = null;
function loadLandmarker() {
  if (!landmarkerPromise) landmarkerPromise = (async () => {
    const { FilesetResolver, PoseLandmarker } = await import(`${LIB}/vision_bundle.mjs`);
    const files = await FilesetResolver.forVisionTasks(`${LIB}/wasm`);
    const make = (delegate) => PoseLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: MODEL, delegate }, runningMode: "VIDEO", numPoses: 1 });
    try { return await make("GPU"); } catch (_) { return make("CPU"); }
  })().catch((e) => { landmarkerPromise = null; throw e; });
  return landmarkerPromise;
}
const BONES = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28]];

/* Liga a câmera e chama onFrame(resultado, fixação) a cada quadro. Devolve stop(). A câmera desliga sozinha se a tela sair do ar. */
export async function start({ video, canvas, pose, facing, onFrame }) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: facing, width: { ideal: 960 }, height: { ideal: 720 } } });
  let alive = true;
  const stop = () => { alive = false; stream.getTracks().forEach((t) => t.stop()); video.srcObject = null; };
  try {
    if (!video.isConnected) { stop(); return stop; }
    video.srcObject = stream; await video.play();
    const lm = await loadLandmarker();
    const ctx = canvas.getContext("2d"), input = document.createElement("canvas"), ictx = input.getContext("2d");
    const hold = holder(), flip = pose === "handstand"; // o modelo reconhece melhor pessoas em pé: gira a imagem e desfaz nos pontos
    let lastTime = -1;
    const loop = () => {
      if (!alive) return;
      if (!video.isConnected) { stop(); return; }
      if (video.videoWidth && video.currentTime !== lastTime) {
        lastTime = video.currentTime;
        const w = video.videoWidth, h = video.videoHeight;
        if (canvas.width !== w || canvas.height !== h) { canvas.width = input.width = w; canvas.height = input.height = h; }
        ictx.setTransform(flip ? -1 : 1, 0, 0, flip ? -1 : 1, flip ? w : 0, flip ? h : 0); ictx.drawImage(video, 0, 0);
        const now = performance.now(), raw = lm.detectForVideo(input, now).landmarks[0];
        const pts = raw && raw.map((q) => ({ x: (flip ? 1 - q.x : q.x) * w, y: (flip ? 1 - q.y : q.y) * h, visibility: q.visibility }));
        const res = judge(pts ? measure(pose, pts) : null);
        ctx.clearRect(0, 0, w, h);
        if (pts) {
          ctx.lineWidth = Math.max(3, w / 160); ctx.lineCap = "round"; ctx.strokeStyle = res.ok ? "#4ade80" : "#ffd95a";
          BONES.forEach(([a, b]) => { if (!seen(pts[a], pts[b])) return; ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b].x, pts[b].y); ctx.stroke(); });
        }
        onFrame(res, hold(res, now));
      }
      requestAnimationFrame(loop);
    };
    loop();
    return stop;
  } catch (e) { stop(); throw e; }
}
