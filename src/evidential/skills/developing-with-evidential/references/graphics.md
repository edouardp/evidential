# Cell graphics

## Marks and fluent labels

Declare the graphic with `col.bar`, `point`, `range`, `stacked_bar`, `strip`,
`boxplot` or `distribution`. Chain additional marks on a mark column when they
share its track. Scalar text/number columns do not have a `.bar()` decorator.

```python
from evidential import EvidentialTable, col, domain, label

observations = [
    {"item": "A", "actual": 75, "target": 60, "change": 12,
     "renewal": 30, "new": 45, "history": [5, 4, 8, 9, 8]},
    {"item": "B", "actual": 40, "target": 65, "change": -8,
     "renewal": 25, "new": 15, "history": [3, 4, 4, 2, 5]},
]
counts = domain.numeric("counts").bounds(0, 100)
graphics_table = EvidentialTable(
    observations,
    columns=[
        col.text("item"),
        col.bar("actual", format="num0", color="#2563eb",
                label=label.fmt("num0").bold().auto_position("outside end"))
            .domain(counts).scale(axis=True, axis_position="bottom", gridlines=True),
        col.bar("change", format="num0", center=True, color="#0f766e",
                color_negative="#dc2626", label=label.auto_position("outside end"))
            .scale(domain=(-20, 20)),
        col.stacked_bar("renewal", "new", title="Renewal · New",
                        colors=["#2563eb", "#0f766e"], normalize="percent",
                        labels="percent", label_align="center"),
        col.sparkline("history", type="change", delta=True, y_fmt="num0", width=150),
    ],
    border=False,
    page_size=0,
)
```

Fluent labels mirror text styling: `label.fmt`, `.bold()`, `.italic()`,
`.font(...)`, `.color(...)` / `.colour(...)`. Start/end are numeric endpoints,
so negative bars retain the intended anchoring. Positions include `inside
start`, `inside end`, `outside start`, `outside end`, `center`, `above`, and
`below`; applicability depends on the mark.

For bars, `.auto_position("outside end")` first tries that preferred position,
then its inside/outside counterpart at the same endpoint, then omits the label
if neither fits. `.position(...)` chooses fixed placement. Use the preferred
inside/outside and start/end explicitly instead of inventing `position="auto"`.
The renderer handles inside contrast unless a color is explicitly supplied.

## Legends

Append `.legend()` to a mark column when colour identifies series or categories.
It adds a compact wrapping key above the table, alongside the title/subtitle.
Stacks, bars, points, ranges and strips share the method; each opted-in column
gets a group named after its rendered heading. Source names are automatic.
Use `.legend(["Actual", "Target"])` for ordered names or
`.legend({"target": "Budget"})` to override selected sources. A `None` name omits
an entry, useful for a connecting range behind several coloured points.
`.legend(False)` disables a key. Strip keys come from their `colors` mapping.
Use `.legend(outline=True)` for one thin box around the combined key.
Column headings are omitted for a single key and shown for multiple keys;
`column_names=True` or `False` overrides this per column.
Legends require fixed colours; per-row colour references do not identify
categories on their own. As with other additions, check installed capabilities
before using `.legend()` against an older published package.

## Domains and guides

Use `.scale(domain=(low, high), ...)` for a mark column's fixed track. Use
`.domain("name")` to pool compatible columns, or a reusable
`domain.numeric("name").bounds(low, high)` to fix shared endpoints. The shared
domain also works for heatmaps and sparklines. Put shared bounds on the domain
builder, not on each member's `.scale(domain=...)`.

Use fixed bounds when separate filtered views need comparability. A default
inferred range can change with filtering; sharing a name alone pools current
values rather than freezing them. Signed centered bars need a meaningful
symmetric domain when comparisons across views matter.

`.scale(axis=True, axis_position="top" | "bottom", gridlines=True)` puts the
axis outside body rows. Reference lines and bands belong on the mark column:
`.reference_line(70, color="#dc2626")` and
`.reference_band(60, 80, color="#fef3c7")`. Explicit band colors retain their
alpha; the default band is tinted. Do not add fake records for axes or guides.

## Comparisons and composition

```python
comparison = EvidentialTable(
    observations,
    columns=[
        col.text("item"),
        col.range("target", "actual", color="#0f766e", color_negative="#dc2626",
                  direction_marker=True)
            .point("target", color="#94a3b8", size=9)
            .point("actual", color="#2563eb", size=10, outline=False)
            .title("Target → Actual").scale(domain=(0, 100), axis=True),
    ],
    border=False,
)
```

`col.range` draws from the first endpoint to the second; `color_negative`
colors a decreasing connector and `direction_marker=True` adds its chevron.
Points support `outline=False` or a CSS outline color. Keep glyph styling
separate from `.cell_style(...)`, which styles the surrounding cell.
Cell fills accept RGBA or eight-digit hex alpha. For example,
`.color(scale=["red", "#ffffffcc", "blue"], min=-1, max=1, midpoint=0)`
keeps the endpoints opaque and makes the white neutral 80% opaque. Alpha
interpolates between stops. Stripes and hover tints show through the cell fill;
text and marks retain their own opacity. Frozen cells use an opaque backing
under the same layers, and selection tint stays above the fill. Notebook 12
compares opaque, partially transparent and transparent neutrals.

For several scalar point series, pass the fields or their display-name mapping
directly: `col.points({"target": "Target", "actual": "Actual"}, connect=True)`.
It chooses categorical colours automatically; `palette="viridis"` samples a
named range and a colour list supplies custom stops. `.legend()` uses the same
names and colours. The renderer calculates the connecting span, so data needs
no artificial minimum/maximum fields or connector entry in the legend.
Single-string `col.points("samples")` continues to read an array of observations.

Stack sources are additive segment magnitudes. `normalize="percent"` maps
the cumulative stack to 0–100; use a 0–100 axis, not 0–1, for that normalized
stack. A scalar fraction formatted with `pct1` instead uses 0–1. For diverging
stacks, inspect `diverge_at` and `neutral` semantics in the installed API.

## Sparklines and distributions

Sparkline types are `line`, `area`, `bar`, `points`, and `change`. Supply ordered
numbers, pairs, or objects with explicit `x`/`y` bindings. Nulls preserve gaps;
markers can be `True` or `"ends"`. `y_fmt` supplies tooltip units; inspection
expands abbreviated/rounded numbers to readable full values. Sparklines select
one observation by x-position. Signed-area tooltip swatches match the fill on
the observation's side of the reference.

An observation struct's `color` key overrides its bar, dot, or change marker
colour. Other scalar fields besides the plotted coordinates appear as extra
tooltip lines.

```python
history = [
    {"x": "Mon", "y": 3, "color": "#2563eb", "outcome": "succeeded"},
    {"x": "Tue", "y": 1, "color": "#dc2626", "outcome": "failed"},
]
table = EvidentialTable([{"history": history}], columns=[col.sparkline("history", type="bar")])
```

Use `color="@history_colours"` to read a sibling array in original observation
order, including gaps. The sibling can be omitted from the displayed columns.
Construction and data updates reject unequal lengths when both arrays are
present and reject a present non-array sibling value. An absent or null sibling
array or a missing, null, blank, non-string, or invalid colour entry falls
back. If unvalidated arrays reach the renderer, missing entries fall back and
surplus entries are ignored.

Alternatively, use `color_by="outcome", colors={"succeeded": "#2563eb", "failed": "#dc2626"}`
to map a string field on each observation. Missing categories, unmapped
categories, and invalid mapped colours fall back. Category maps currently have
no automatic legend.

In dark mode, literal colours in `colors` stay exact by default and adapt only
with `adapt_colors=True`. `color.theme(...)` follows the widget's scheme, and
`color.fixed(...)` keeps its exact colour even when adaptation is enabled.

All columns support `.tooltip(False)`, `.tooltip("@field")` and literal
multiline text. Hover delays are seconds: table
`settings(tooltips={"delay": 0.8, "text_delay": 1.5})`, or per-column
`.tooltip(delay=0)`. Defaults are instant graphics and 0.8s for text; keyboard
and touch inspection is immediate. Point plots show the 10 entries nearest the
pointer in screen space, then sort them by numeric x-value. Override the positive
integer limit with `.tooltip(max_entries=20)` or table-wide
`settings(tooltips={"max_entries": 20})`; column options take precedence.
Point plots can collect overlapping dots,
while stacks and strips inspect one segment. See notebook 55 for runnable examples.

Opaque, differently coloured points with centres inside a bounded 1px cluster
render as equal pie sectors automatically. Clusters recalculate on resize;
adjacent points cannot chain into a wider cluster. Translucent and differently
sized marks retain ordinary rendering. Every underlying value remains
inspectable through keyboard navigation, with the same per-popup limit.
Notebook 48 prints the values beside two-/three-/four-sector examples.
Matching bar-shaped points use equal bands along their long axis instead:
top-to-bottom in declaration order, rotating with `angle`. See notebook 62
for two, three and four colors, horizontal bars and rotated bars.

- `type="change"` interprets input as signed changes/outcomes by default.
  For absolute observations such as `[5, 4, 8]`, set `delta=True` to compare
  adjacent values. The first comparison stays blank; missing values break
  adjacency. `steady=(low, high)` is inclusive and defaults to `(0, 0)`.
- All sparkline styles accept `.gradient(scale="viridis", min=..., max=...)`,
  `.gradient(scale=[...], midpoint=0)`, or explicit `.gradient(stops=[...])` using y.
  This colors the graphic, not the cell background. Inferred bounds pool
  matching details before pagination. Color bounds alone do not change geometry.
  A shared `.domain(...)` can also share the palette.
- Bars/lines/areas use a vertical gradient in data-y space, including between
  observations. Explicit alpha stops allow transparent baselines; closely spaced
  stops create sharp threshold bands. Colors beyond fixed endpoints clamp
  without clipping the data. Missing observations leave gaps.
- Discrete mark colour comes from the observation `color`, then the sibling
  array or category map, then `marker_color` where applicable, then the gradient,
  then the solid or theme default. A binding or map can be combined with a
  gradient. For lines and areas, per-observation colours apply to visible
  markers only. Tooltips use the resolved mark colour or sample the chart paint
  when there is no visible marker.
- Area-only `fill_opacity=0.5` sets a fixed opacity; `fill_opacity=(0, 0.6)`
  fades from transparent at the reference/zero baseline toward 60% opacity at
  each plotted y edge, leaving the outline unchanged. It multiplies color-stop
  alpha. Plain fills default to 0.22; gradients default to 1 to honor alpha.
- Change gradients keep the whole steady interval at the palette midpoint,
  even on asymmetric domains. Fixed bounds must contain it. Explicit stops
  instead define a direct y lookup. Legacy `color_scale`/`color_domain` options
  and fluent `.color()` remain supported; use `.gradient()` in new examples.
- A signed area can use `reference=1, signed=True` to fill above/below a 100%
  baseline. Format fractions with `y_fmt="pct1"`. Share/fix domains explicitly
  when multiple rows need comparable vertical geometry.
- `col.distribution` expects a supplied density profile with `x` and `y`
  bindings. It is a density band, not a histogram or generic array plot.
  Add a median with `.point("median", ...)` on the same domain; compute the
  statistical estimate upstream and explain its units/normalization.

Allow chart columns room for readable marks and labels. Ordinary text/numeric
columns fit content; chart tracks use remaining space and minimum widths.
`stretch=False` makes a compact table; `width=` limits its container. Inspect
the rendered table at the target width rather than shortening source values
or clipping meaningful labels to hide a layout problem.

## Numeric gradients and scale strips

Use `col.range("low", "high", cap="round", size=8).gradient(scale="viridis",
min=0, max=100).scale(domain=(0, 100))` for a pill-shaped interval colored by
numeric x value. `.gradient(...)` refines the last numeric mark: bar, point,
points, range, box plot or density band. Append points after it to retain
independent point colors. Its `scale`, `stops`, `min`, `max`
and `midpoint` arguments match `.color()`. Bounds default to the column's
coordinate domain, rather than restarting at each interval. Explicit bounds
keep colors stable across filtering. Value stops and alpha colors work;
out-of-domain colors clamp. Clipped ends stay square. Do not combine a gradient
with solid `color` or `color_negative` on the same mark. Notebook 61 demonstrates
a city chooser using historical monthly temperature extremes; notebook 48 shows
point overlays, transparent stops and reversed/clipped/missing intervals.

Automatic text contrast composites alpha over the actual cell/row/host surface,
including dark surfaces. Inside-bar labels also account for bar opacity.
Explicit text/label colours override automatic contrast. Notebook 12 has
light/dark surface comparisons; there is no new dark-mode API.

Spans paint continuously along x; points and tooltip swatches sample their value.
Density still controls band opacity. Gradient bars honor alpha directly; solid bars
keep their existing opacity. Cell backgrounds and sparklines use the same
`.gradient(...)` arguments, with `.color(...)` retained for compatibility.
Categorical stacks/strips, chips, ratings and repeated symbols keep their existing APIs.

Use `.scale(gradient=True, axis_position="bottom")` for a three-pixel color strip
outside the rows, enabling the numeric axis automatically. It requires a mark
gradient; do not combine it with `axis=False`. The strip follows the last gradient
mark in a composite column, including fixed color bounds, log/reversed geometry
and alpha. Solid overlays do not replace it. Numeric gradients use this strip
rather than categorical `.legend()` keys. See notebook 63 for a comparison of
all supported numeric visuals. Centered bar origins remain above opaque fills;
points and labels remain above the origin.

## Marker shapes and repeated symbols

`col.point` and `col.points` accept `shape=` and clockwise `angle=` degrees.
Choose `circle` (default), `square`, `rounded`, `triangle`, `diamond`, `cross`,
`star` or `bar`; these names form the public `MarkerShape` Literal.
Use `shape="cross", angle=45` for an X, or `shape="triangle", angle=270` for a
left-pointing equilateral triangle. All shapes accept `outline=True`, `False`, or
a color. Named point series retain their existing outline-free default.
Legends reproduce the shape/angle/outline. Overlaps combine only compatible
shape, angle and size, within one pixel for the whole cluster; mixed shapes
retain declaration order. Scalar/array points keep their original tooltip data.

Repeated counts use `col.number("n").symbols(...)`, `col.symbols("n", ...)`, or
`col.shapes("n", ...)`. `col.rating("n", shape="star", max=5)` shares the same
geometry and supports angle/outline. Familiar geometric glyphs such as `■`,
`★` and `☆` resolve to those paths too; empty `☆` slots are hollow. Other text
and emoji stay text. Outline=False suppresses hollow strokes as well. Symbol
size is applied once in em; point sizes are pixels and refer to unrotated boxes.
Sparkline `type="points"` and optional line/area markers accept the same shape,
angle and outline, with their existing outline-free default. Bar/change styles
do not have marker shape options. Notebook 62 demonstrates the combinations.

## Light and dark colours

Use `settings(color_scheme="auto", adapt_colors=True)` to share a palette across
notebook themes. `auto` follows the host before the OS; `light` and `dark` force
a scheme. Named palettes adapt automatically; custom literals adapt only with
`adapt_colors=True`. DimensionGrid accepts the same options and `theme`.

From `evidential import color`, use `color.theme("neutral", alpha=0.8)` at the
centre of a diverging palette. It follows the surface and preserves transparency.
Other roles: surface, text, muted, accent, positive, negative.
`color.fixed("#dc2626")` preserves an exact colour even when adaptation is on.
White remains white; do not use it when you mean a theme-neutral midpoint.
Use the same declarations for marks, gradients and data-supplied colour fields.
Avoid duplicating palettes for each mode. Leave text colour automatic where
possible; review arbitrary low-opacity marks in both schemes.
