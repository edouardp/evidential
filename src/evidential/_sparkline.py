"""Normalize sparkline settings for both fluent and mapping declarations."""

from __future__ import annotations

import math
from collections.abc import Mapping, Sequence
from typing import Any

from ._color import normalize_value_colors
from ._marker import normalize_marker_options
from .configuration import COLOR_SCALES, SparklineOptions, validate_options


def _validate_marker_kind(spec: Mapping[str, Any]) -> None:
    if spec.get("type") in ("bar", "change") and {"shape", "angle", "outline"}.intersection(spec):
        raise ValueError("sparkline shape, angle and outline apply to points or line/area markers")


def _normalize_observation_colors(spec: dict[str, Any]) -> None:
    color = spec.get("color", "")
    if color.startswith("@"):
        if "color_column" in spec:
            raise ValueError("sparkline color='@column' already specifies color_column")
        spec["color_column"] = spec.pop("color")[1:]
    if "color_column" in spec:
        if not spec["color_column"].strip():
            raise ValueError("sparkline color binding needs a column name after '@'")
        if "color" in spec or "color_by" in spec or "colors" in spec:
            raise ValueError("sparkline color binding is mutually exclusive with solid color and category mapping")
    if ("color_by" in spec) != ("colors" in spec):
        raise ValueError("sparkline color_by and colors must be supplied together")
    if "colors" in spec:
        if not spec["color_by"].strip():
            raise ValueError("sparkline color_by needs an observation field name")
        if not spec["colors"] or any(not color.strip() for color in spec["colors"].values()):
            raise ValueError("sparkline colors needs a nonempty map of nonblank colors")
        spec["colors"] = {category: color.strip() for category, color in spec["colors"].items()}


def normalize_sparkline_options(options: Mapping[str, Any]) -> dict[str, Any]:
    """Validate change thresholds and palettes without changing caller-owned data."""
    spec = normalize_marker_options({key: value for key, value in options.items() if value is not None})
    validate_options(spec, SparklineOptions, "column.sparkline_options")
    _normalize_observation_colors(spec)
    if "reference_color" in spec and "reference" not in spec:
        raise ValueError("sparkline reference_color requires reference")
    _validate_marker_kind(spec)
    change = spec.get("type", "line") == "change"
    if "fill_opacity" in spec:
        if spec.get("type", "line") != "area":
            raise ValueError("sparkline fill_opacity requires type='area'")
        opacity = spec["fill_opacity"]
        values = (opacity,) if isinstance(opacity, (int, float)) else opacity
        if any(isinstance(value, bool) or not math.isfinite(value) or not 0 <= value <= 1 for value in values):
            raise ValueError("sparkline fill_opacity must contain finite opacities between 0 and 1")
        spec["fill_opacity"] = opacity if isinstance(opacity, (int, float)) else tuple(opacity)
    if not change and {"delta", "steady"}.intersection(spec):
        raise ValueError("delta and steady require sparkline type='change'")
    if change and "reference" in spec:
        raise ValueError("sparkline reference does not apply to type='change'")
    for name in ("steady", "color_domain"):
        if name not in spec:
            continue
        lo, hi = spec[name]
        if not all(math.isfinite(value) for value in (lo, hi)) or lo > hi or (name == "color_domain" and lo == hi):
            raise ValueError(
                f"sparkline {name} must be a finite, ordered pair"
                + (" with distinct endpoints" if name == "color_domain" else "")
            )
        spec[name] = (lo, hi)
    steady = spec.get("steady", (0, 0))
    domain = spec.get("color_domain")
    if change and domain is not None and (domain[0] > steady[0] or domain[1] < steady[1]):
        raise ValueError("sparkline color_domain must contain the steady range")
    palette = spec.get("color_scale")
    if palette is not None:
        if "color" in spec:
            raise ValueError("sparkline color and color_scale are mutually exclusive")
        if isinstance(palette, str):
            if palette.lower() not in COLOR_SCALES:
                raise ValueError(f"Unknown colour scale {palette!r}")
        elif len(palette) < 2 or any(not color.strip() for color in palette):
            raise ValueError("sparkline color_scale needs at least two nonempty colors")
        else:
            spec["color_scale"] = list(palette)
    elif domain is not None:
        raise ValueError("sparkline color_domain requires color_scale")
    for name in ("width", "height"):
        if name in spec and (not math.isfinite(spec[name]) or spec[name] <= 0):
            raise ValueError(f"sparkline {name} must be finite and positive")
    if change and any(spec.get(name) for name in ("markers", "marker_color", "signed", "fit_to_data")):
        raise ValueError("change sparklines use fixed rectangles; markers, signed and fit_to_data do not apply")
    return spec


def validate_sparkline_color_arrays(columns: Sequence[Mapping[str, Any]], rows: Sequence[Mapping[str, Any]]) -> None:
    """Check positional bindings where the display rows provide both values."""
    for column in columns:
        binding = (column.get("sparkline_options") or {}).get("color_column")
        if column.get("viz") != "sparkline" or not binding:
            continue
        name = column["name"]
        for index, row in enumerate(rows, start=1):
            observations, colors = row.get(name), row.get(binding)
            if not isinstance(observations, list) or colors is None:
                continue
            if not isinstance(colors, list):
                raise TypeError(f"Sparkline {name!r} expects color column {binding!r} to be an array on row {index}")
            if len(colors) != len(observations):
                raise ValueError(
                    f"Sparkline {name!r} has {len(observations)} observations but color column {binding!r} "
                    f"has {len(colors)} entries on row {index}"
                )


def normalize_sparkline_colors(options: Mapping[str, Any], colors: Mapping[str, Any]) -> dict[str, Any]:
    """Reuse the cell gradient declaration for observation y values, without row bindings."""
    spec = normalize_value_colors(colors, "sparkline color")
    palette = spec.get("color_scale")
    legacy = options.get("color_scale")
    if legacy is not None and palette is not None:
        if (legacy.lower() if isinstance(legacy, str) else list(legacy)) != (
            palette.lower() if isinstance(palette, str) else list(palette)
        ):
            raise ValueError("Conflicting sparkline color scales; configure the gradient with .color()")
    domain = options.get("color_domain")
    if domain is not None and any(
        key in spec and spec[key] != bound for key, bound in zip(("min", "max"), domain, strict=True)
    ):
        raise ValueError("Conflicting sparkline color bounds; configure the gradient with .color()")
    if spec and options.get("color") is not None:
        raise ValueError("sparkline color and gradient options are mutually exclusive")
    if options.get("type") == "change":
        lo, hi = options.get("steady", (0, 0))
        if spec.get("min", lo) > lo or spec.get("max", hi) < hi:
            raise ValueError("sparkline color bounds must contain the steady range")
        if "midpoint" in spec and spec["midpoint"] != (lo + hi) / 2:
            raise ValueError("change sparkline color midpoint must match the steady interval's center")
    return spec
