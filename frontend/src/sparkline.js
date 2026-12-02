import {markerGraphic} from "./marker-shapes.js";
import { h } from "./dom.js";
import { inspectable } from "./tooltips.js";
import { observationTooltip, tooltipValue } from "./tooltip-data.js";
import { numeric } from "./mark-data.js";
import { sparklinePoints } from "./sparkline-data.js";
import { renderChangeSparkline } from "./change-sparkline.js";
import { cssColorOrNull, dataColor, observationColor, resolveColor } from "./color.js";
import { sparklineColorScale } from "./sparkline-colors.js";
import { verticalGradient } from "./sparkline-gradient.js";

export { sparklinePoints } from "./sparkline-data.js";

function boundObservationColor(source, opts, color) {
  if (opts.colors && source && typeof source === "object" && !Array.isArray(source)) {
    const category = source[opts.color_by];
    if (typeof category === "string" && Object.hasOwn(opts.colors, category)) {
      return cssColorOrNull(resolveColor(opts.colors[category]));
    }
  }
  return typeof color === "string" ? cssColorOrNull(dataColor(color.trim(), opts)) : null;
}

export function renderSparkline(col, value, preparedColor, sharedRange, colorArray) {
  const opts = col.sparkline_options || {};
  const points = sparklinePoints(value, opts);
  const present = points.filter(point => point[1] != null);
  if (!present.length) return h("span", { class: "et-null" }, "–");

  const lookup = preparedColor || sparklineColorScale(col, present.map(point => point[1]), sharedRange);
  const boundColors = Array.isArray(colorArray) ? colorArray : [];
  const perObservation = (source, index) => observationColor(source, opts)
    || boundObservationColor(source, opts, boundColors[index]);
  if (opts.type === "change") return renderChangeSparkline(points, opts, lookup, perObservation);

  const width = opts.width || 64;
  const height = opts.height || 18;
  const pad = 1.5;
  const ys = present.map((point) => point[1]);
  let min = Math.min(...ys);
  let max = Math.max(...ys);
  const reference = numeric(opts.reference);
  if (reference != null) {
    min = Math.min(min, reference);
    max = Math.max(max, reference);
  }
  if (!opts.fit_to_data) {
    min = Math.min(0, min);
    max = Math.max(0, max);
  }
  if (sharedRange?.shared) { min = sharedRange.min; max = sharedRange.max; }
  const span = max - min || 1;
  // Numeric/date x coordinates preserve elapsed distance. Categorical labels
  // retain ordinal spacing, including the slots occupied by missing values.
  const xNumber = x => numeric(x) ?? (typeof x === "string" && /^\d{4}-\d\d-\d\d/.test(x) ? Date.parse(x) : NaN);
  const xs = points.map(point => xNumber(point[0]));
  const quantitativeX = xs.every(Number.isFinite);
  const xmin = quantitativeX ? Math.min(...xs) : 0;
  const xmax = quantitativeX ? Math.max(...xs) : points.length - 1;
  const origin = Math.max(min, Math.min(max, reference ?? 0));
  const baseline = pad + (height - pad * 2) * (1 - (origin - min) / span);
  const scaled = points.map(([x, y, source], index) => ({
    x: xmax > xmin ? pad + ((quantitativeX ? xs[index] : index) - xmin) / (xmax - xmin) * (width - pad * 2) : width / 2,
    y: y == null ? null : pad + (height - pad * 2) * (1 - (y - min) / span),
    raw: [x, y],
    source,
    color: y == null ? null : perObservation(source, index),
  }));

  const color = resolveColor(opts.color) || "var(--et-accent, #2563eb)";
  const pointColor = point => point.color || lookup?.(point.raw[1]) || color;
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "et-sparkline");
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  const tooltip = ([x, y]) => {
    const title = document.createElementNS(svgNS, "title");
    const yText = tooltipValue(y, opts.y_fmt);
    title.textContent = x === undefined || x === null || x === "" ? yText : `${x}: ${yText}`;
    return title;
  };

  // Explicit references are visible even for a one-sided series.
  if ((reference != null && reference >= min && reference <= max)
    || (reference == null && !opts.fit_to_data && min < 0 && max > 0)) {
    const zero = document.createElementNS(svgNS, "line");
    zero.setAttribute("x1", "0");
    zero.setAttribute("x2", String(width));
    zero.setAttribute("y1", String(baseline));
    zero.setAttribute("y2", String(baseline));
    zero.setAttribute("class", "et-sparkline-reference");
    zero.setAttribute("stroke", opts.reference_color || "color-mix(in srgb, CanvasText 20%, transparent)");
    zero.setAttribute("stroke-width", "1");
    if (reference != null) {
      zero.setAttribute("stroke-dasharray", "2 2");
      zero.append(tooltip([null, reference]));
    }
    svg.append(zero);
  }

  const type = opts.type || "line";
  const gradientGeometry = {min, max, origin, top: pad, bottom: height - pad};
  const stroke = lookup && (type === "line" || type === "area" || type === "bar")
    ? verticalGradient(svg, lookup, gradientGeometry) : color;
  const fillOpacity = opts.fill_opacity ?? (lookup ? 1 : 0.22);
  const areaPaint = fill => lookup && fillOpacity === 1 ? stroke
    : lookup || Array.isArray(fillOpacity)
      ? verticalGradient(svg, lookup || (() => fill), {...gradientGeometry, opacity: fillOpacity}) : fill;
  const showMarkers = !!opts.markers || type === "points";
  const endsOnly = opts.markers === "ends";
  if (type === "bar") {
    const slot = width / scaled.length;
    const barWidth = Math.max(1, slot * 0.7);
    scaled.forEach((point) => {
      if (point.y == null) return;
      const top = Math.min(point.y, baseline);
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", String(Math.max(0, point.x - barWidth / 2)));
      rect.setAttribute("y", String(top));
      rect.setAttribute("width", String(barWidth));
      rect.setAttribute("height", String(Math.max(1, Math.abs(baseline - point.y))));
      rect.setAttribute("rx", "0.5");
      const fill = point.color || stroke;
      rect.setAttribute("fill", fill);
      rect.append(tooltip(point.raw));
      inspectable(rect, observationTooltip(point.raw[0], point.raw[1], opts.y_fmt, point.source, pointColor(point),
        [opts.x, opts.y, "x", "y", "value"]), {priority: 2});
      svg.append(rect);
    });
  } else if (type !== "points") {
    const segments = [];
    let segment = [];
    for (const point of scaled) {
      if (point.y == null) {
        if (segment.length) segments.push(segment);
        segment = [];
      } else segment.push(point);
    }
    if (segment.length) segments.push(segment);
    // Every contiguous run uses the same y-space paint, including across gaps.
    const signed = opts.signed && !lookup;
    const fill = type === "area" ? areaPaint(color) : null;
    const negativeFill = type === "area" && signed ? areaPaint("var(--et-negative, #dc2626)") : null;
    const opacity = lookup || Array.isArray(fillOpacity) ? 1 : fillOpacity;
    for (const run of segments) {
      const linePoints = run.map((point) => `${point.x},${point.y}`).join(" ");
      if (type === "area") {
        if (signed) {
          // Split the fill at the reference (zero by default).
          const split = baselineCrossings(run, baseline);
          addArea(svgNS, svg, split, baseline, (point) => Math.min(point.y, baseline), fill, opacity);
          addArea(svgNS, svg, split, baseline, (point) => Math.max(point.y, baseline), negativeFill, opacity);
        } else {
          addArea(svgNS, svg, run, baseline, (point) => point.y, fill, opacity);
        }
      }
      const poly = document.createElementNS(svgNS, "polyline");
      poly.setAttribute("points", linePoints);
      poly.setAttribute("fill", "none");
      poly.setAttribute("stroke", stroke);
      poly.setAttribute("stroke-width", "1.25");
      poly.setAttribute("stroke-linejoin", "round");
      poly.setAttribute("stroke-linecap", "round");
      svg.append(poly);
    }
  }
  scaled.forEach((point, index) => {
    if (point.y == null) return;
    const isEnd = index === 0 || index === scaled.length - 1;
    const visible = showMarkers && (!endsOnly || isEnd);
    const markerColor = point.color || resolveColor(opts.marker_color) || pointColor(point);
    let dot;
    if (visible && opts.shape && opts.shape !== "circle") {
      dot = markerGraphic({shape: opts.shape, angle: opts.angle, color: markerColor,
        outline: opts.outline ?? false});
      dot.setAttribute("x", String(point.x - 2.2));
      dot.setAttribute("y", String(point.y - 2.2));
      dot.setAttribute("width", "4.4");
      dot.setAttribute("height", "4.4");
      dot.style.width = dot.style.height = "4.4px";
    } else {
      dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", String(point.x));
      dot.setAttribute("cy", String(point.y));
      dot.setAttribute("r", visible ? "2.2" : "2.5");
      dot.setAttribute("fill", visible ? markerColor : "transparent");
      if (visible && opts.outline) {
        dot.setAttribute("stroke", opts.outline === true ? "var(--et-marker-outline, color-mix(in srgb, Canvas 60%, transparent))" : resolveColor(opts.outline));
        dot.setAttribute("stroke-width", "1");
      }
    }
    dot.dataset.sparklineObservation = "true";
    dot.append(tooltip(point.raw));
    const tooltipColor = type === "area" && opts.signed && !lookup && !visible
      ? point.raw[1] < (reference ?? 0) ? "var(--et-negative, #dc2626)" : color
      : visible ? markerColor : type === "bar" ? pointColor(point) : lookup?.(point.raw[1]) || color;
    inspectable(dot, observationTooltip(point.raw[0], point.raw[1], opts.y_fmt, point.source, tooltipColor,
      [opts.x, opts.y, "x", "y", "value"]), {priority: 3});
    svg.append(dot);
  });
  return svg;
}

/** Insert exact intersections so signed fills change color where the line crosses. */
function baselineCrossings(points, baseline) {
  const split = [];
  for (const point of points) {
    const previous = split.at(-1);
    if (previous && (previous.y - baseline) * (point.y - baseline) < 0) {
      const fraction = (baseline - previous.y) / (point.y - previous.y);
      split.push({x: previous.x + fraction * (point.x - previous.x), y: baseline});
    }
    split.push(point);
  }
  return split;
}

/** Add an area polygon under a sparkline, following a per-point baseline clip. */
function addArea(svgNS, svg, scaled, baseline, clip, fill, opacity) {
  const area = document.createElementNS(svgNS, "polygon");
  const points = scaled.map((point) => `${point.x},${clip(point)}`).join(" ");
  area.setAttribute(
    "points",
    `${points} ${scaled[scaled.length - 1].x},${baseline} ${scaled[0].x},${baseline}`,
  );
  area.setAttribute("fill", fill);
  area.setAttribute("opacity", String(opacity));
  svg.append(area);
}
