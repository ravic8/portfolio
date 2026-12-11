import { useEffect, useRef } from "react";
import volume from "../data/lens-reliance-volume.json";
import replay from "../data/stream-reliance-replay.json";

type ProductKind = "lens" | "stream";

const bucketSeconds = 10;
const volumeBuckets = volume.points.reduce<number[]>((buckets, [second, shares]) => {
  buckets[Math.floor(second / bucketSeconds)] += shares;
  return buckets;
}, Array<number>(60).fill(0));
const maxVolume = Math.max(...volumeBuckets);
const prices = replay.points.map(([, price]) => price);
const lowPrice = Math.min(...prices);
const highPrice = Math.max(...prices);

function drawChart(canvas: HTMLCanvasElement, kind: ProductKind) {
  const { width, height } = canvas.getBoundingClientRect();
  if (width === 0 || height === 0) return;
  const context = canvas.getContext("2d");
  if (!context) return;

  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.scale(canvas.width / width, canvas.height / height);

  const top = 5;
  const bottom = height - 1;
  context.strokeStyle = kind === "lens" ? "#dddff3" : "#2e4942";
  context.lineWidth = 1;
  context.beginPath();
  for (let line = 0; line <= 4; line++) {
    const y = top + (bottom - top) * line / 4;
    context.moveTo(0, y);
    context.lineTo(width, y);
  }
  for (let line = 1; line < 4; line++) {
    const x = width * line / 4;
    context.moveTo(x, top);
    context.lineTo(x, bottom);
  }
  context.stroke();

  if (kind === "lens") {
    const step = width / volumeBuckets.length;
    context.fillStyle = "#6654dc";
    volumeBuckets.forEach((shares, index) => {
      const barHeight = (bottom - top) * shares / maxVolume;
      context.fillRect(index * step, bottom - barHeight, step * 0.76, barHeight);
    });
    return;
  }

  const priceY = (price: number) => {
    const fraction = (price - lowPrice) / (highPrice - lowPrice);
    return bottom - 5 - fraction * (bottom - top - 10);
  };
  const lastX = width * replay.points[replay.points.length - 1][0] / replay.durationMs;
  context.beginPath();
  replay.points.forEach(([elapsed, price], index) => {
    const x = width * elapsed / replay.durationMs;
    if (index === 0) context.moveTo(x, priceY(price));
    else context.lineTo(x, priceY(price));
  });
  context.lineTo(lastX, bottom);
  context.lineTo(width * replay.points[0][0] / replay.durationMs, bottom);
  context.closePath();
  const fill = context.createLinearGradient(0, top, 0, bottom);
  fill.addColorStop(0, "rgba(151, 224, 181, .26)");
  fill.addColorStop(1, "rgba(151, 224, 181, .02)");
  context.fillStyle = fill;
  context.fill();

  context.beginPath();
  replay.points.forEach(([elapsed, price], index) => {
    const x = width * elapsed / replay.durationMs;
    if (index === 0) context.moveTo(x, priceY(price));
    else context.lineTo(x, priceY(price));
  });
  context.lineWidth = 1.5;
  context.lineJoin = "round";
  context.strokeStyle = "#b7f591";
  context.stroke();
}

export default function ProductPreview({ kind }: { kind: ProductKind }) {
  const chart = useRef<HTMLCanvasElement>(null);
  const isLens = kind === "lens";

  useEffect(() => {
    const canvas = chart.current;
    if (!canvas) return;
    const render = () => drawChart(canvas, kind);
    const observer = new ResizeObserver(render);
    observer.observe(canvas);
    render();
    return () => observer.disconnect();
  }, [kind]);

  return (
    <figure className={`product-preview product-preview--${kind}`}>
      <figcaption className="preview-caption">
        <span>{isLens ? "Research example" : "Recorded replay"}</span>
        <time dateTime="2026-12-02">2 Dec 2026</time>
      </figcaption>
      <p className="preview-instrument">
        <strong>RELIANCE</strong>
        <span>{isLens ? "Volume · shares per 10s" : "Last traded price · INR"}</span>
      </p>
      <canvas
        ref={chart}
        className="preview-chart"
        role="img"
        aria-label={isLens
          ? "Reliance trading volume in ten-second buckets from 9:15 to 9:25 IST"
          : "Reliance recorded quote prices from 9:15:00 to 9:15:45 IST"}
      />
      <div className="preview-axis" aria-hidden="true">
        <span>{isLens ? "09:15" : "09:15:00"}</span>
        <span>{isLens ? "09:25" : "09:15:45"} IST</span>
      </div>
    </figure>
  );
}
