import GIF from "gif.js.optimized";

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function recordWebM({
  canvas,
  durationMs = 5000,
  fps = 30,
  filename = "invitation-card.webm"
}) {
  const stream = canvas.captureStream(fps);
  const recorder = new MediaRecorder(stream, { mimeType: "video/webm;codecs=vp9" });
  const chunks = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };
  recorder.start();
  await new Promise((resolve) => setTimeout(resolve, durationMs));
  recorder.stop();
  await new Promise((resolve) => {
    recorder.onstop = resolve;
  });
  const blob = new Blob(chunks, { type: "video/webm" });
  downloadBlob(blob, filename);
}

export async function recordMp4OrWebm({
  canvas,
  durationMs = 5000,
  fps = 30
}) {
  const mp4Mime = "video/mp4;codecs=h264";
  const webmMime = "video/webm;codecs=vp9";
  const mimeType = MediaRecorder.isTypeSupported(mp4Mime) ? mp4Mime : webmMime;
  const extension = mimeType.includes("mp4") ? "mp4" : "webm";
  const stream = canvas.captureStream(fps);
  const recorder = new MediaRecorder(stream, { mimeType });
  const chunks = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };
  recorder.start();
  await new Promise((resolve) => setTimeout(resolve, durationMs));
  recorder.stop();
  await new Promise((resolve) => {
    recorder.onstop = resolve;
  });
  const blob = new Blob(chunks, { type: mimeType });
  downloadBlob(blob, `invitation-card.${extension}`);
}

export async function recordGif({
  canvas,
  durationMs = 3000,
  frameStepMs = 100,
  filename = "invitation-card.gif"
}) {
  const gif = new GIF({
    workers: 2,
    quality: 8,
    workerScript: "https://cdn.jsdelivr.net/npm/gif.js.optimized/dist/gif.worker.js"
  });
  const start = performance.now();
  while (performance.now() - start < durationMs) {
    gif.addFrame(canvas, { copy: true, delay: frameStepMs });
    await new Promise((resolve) => setTimeout(resolve, frameStepMs));
  }

  await new Promise((resolve) => {
    gif.on("finished", (blob) => {
      downloadBlob(blob, filename);
      resolve();
    });
    gif.render();
  });
}

export function createMockShareLink() {
  const token = Math.random().toString(36).slice(2, 10);
  return `${window.location.origin}/share/${token}`;
}
