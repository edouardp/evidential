---
status: accepted
date: 2026-12-02
deciders: edouard
---

# ADR-104: Bind Sparkline Observation Colours

## Context and Problem Statement

Sparkline authors can override the colour of an individual observation by
putting a `color` field in its struct. Report queries may already return a
parallel array of colours or a category such as a job outcome. Repacking those
observations can duplicate presentation logic in the query and tie the source
data to a particular palette.

## Decision Drivers

- Reuse the `@column` syntax for row bindings.
- Preserve per-observation overrides and the y-gradient paint model.
- Catch known alignment errors before an incorrect colour is shown.
- Resolve the discrete mark colour and its tooltip swatch together.

## Considered Options

1. Require every observation to carry its own resolved `color` field.
2. Bind a sibling colour array and let reports map categories upstream.
3. Support both a sibling array and a category map in the sparkline declaration.

## Decision Outcome

Use option 3. `color="@column"` reads a sibling array from the same row.
`color_by="field", colors={...}` maps an observation's string field through a
declared palette. A sparkline can use one binding at a time. A category used
only for colour is excluded from heuristic coordinate selection. Explicit or
conventional coordinate fields still take precedence.

Colour precedence for a discrete mark is:

1. The observation's `color` field.
2. Its sibling array entry or category-map match.
3. `marker_color` for visible point, line or area markers when specified.
4. The y gradient, including shared palettes.
5. Solid `color` or the chart's default colour.

An observation field remains the most specific override. Blank or invalid
colours from the observation, sibling array, or category map fall through to the
next colour source. Both binding styles can use a gradient as a fallback. A
literal `color` and an explicit gradient remain mutually exclusive, preserving
existing validation. Gradient bars keep their vertical paint and use the
observation's y colour for the swatch.

Line and area bindings colour visible markers only. The stroke and area keep
their series paint, which also supplies swatches when there is no visible marker.

### Consequences

- A sibling array uses original positions, including null observation slots
  and the first slot when `delta=True`.
- When both arrays are present in a prepared detail row, Python rejects unequal
  lengths during construction and updates. A present non-array sibling value
  also raises when paired with an observation array.
- An absent or null sibling array, a missing, null, blank, or non-string colour
  entry, or an unmapped category falls through to the next colour source.
  With browser-only data, short arrays fall back for missing positions and
  surplus entries are ignored.
- The category map contains enough information for a discrete legend. Connecting
  it to a legend is deferred because the current sparkline legend infrastructure
  describes continuous gradients and their bounds.

## More Information

- [Issue #12](https://github.com/edouardp/evidential/issues/12) describes the use case.
- [ADR-090](090-sparkline-y-color-encodings.md) defines y-gradient paint and swatches.
- The [sparkline API](../api/API.md#visualisations) documents both forms.
