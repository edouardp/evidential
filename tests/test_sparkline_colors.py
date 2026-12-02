"""Sparkline gradients and per-observation colours in fluent and mapping declarations."""

import math

import pytest

from evidential import EvidentialTable, col, domain


def test_sibling_color_binding_is_normalized_and_composes_with_gradients():
    shared = domain.numeric("history").palette("viridis")
    data = [{"series": [1, None, 3], "paint": ["tab:blue", None, "red"]}]
    for column in (
        col.sparkline("series", color="@paint", color_scale="viridis"),
        col.array("series").gradient(scale="viridis").sparkline(color="@paint"),
        col.sparkline("series", color="@paint").gradient(scale="viridis"),
        col.sparkline("series", color="@paint").domain(shared),
        {"name": "series", "viz": "sparkline", "sparkline_options": {"color": "@paint"}},
    ):
        table = EvidentialTable(data, columns=[column])
        options = table.columns[0]["sparkline_options"]
        assert options["color_column"] == "paint"
        assert "color" not in options
        assert table.rows == data
        assert [column["name"] for column in table.columns] == ["series"]


def test_chaining_color_replaces_the_sibling_binding():
    base = col.sparkline("series", color="@paint")
    assert base.sparkline(color="@other")["sparkline_options"]["color_column"] == "other"
    solid = base.sparkline(color="red")
    assert solid["sparkline_options"] == {"type": "line", "color": "red"}
    assert solid.sparkline(color="@paint") == base
    assert base.sparkline(markers=True)["sparkline_options"]["color_column"] == "paint"


def test_category_colors_are_copied_and_work_with_solid_and_gradient_defaults():
    colors = {"passed": "blue", "failed": " red "}
    bar = col.sparkline("series", type="bar", color_by="outcome", colors=colors, color="gray")
    points = col.array("series").sparkline(type="points", color_by="outcome", colors=colors).gradient(scale="viridis")
    mapping = {"name": "series", "viz": "sparkline", "sparkline_options": {"color_by": "outcome", "colors": colors}}
    colors["passed"] = "green"
    for column, expected in [(bar, "blue"), (points, "blue"), (mapping, "green")]:
        table = EvidentialTable([{"series": [{"y": 1, "outcome": "passed"}]}], columns=[column])
        options = table.columns[0]["sparkline_options"]
        assert options["color_by"] == "outcome"
        assert options["colors"] == {"passed": expected, "failed": "red"}


@pytest.mark.parametrize(
    ("options", "error", "message"),
    [
        ({"color": "@  "}, ValueError, "column name"),
        ({"color_by": "outcome"}, ValueError, "supplied together"),
        ({"colors": {"passed": "blue"}}, ValueError, "supplied together"),
        ({"color_by": "", "colors": {"passed": "blue"}}, ValueError, "field name"),
        ({"color_by": "outcome", "colors": {}}, ValueError, "nonempty map"),
        ({"color_by": "outcome", "colors": {"passed": " "}}, ValueError, "nonblank colors"),
        ({"color_by": "outcome", "colors": {1: "blue"}}, TypeError, "sparkline_options.colors"),
        ({"color_by": "outcome", "colors": {"passed": 1}}, TypeError, "sparkline_options.colors"),
        (
            {"color": "@paint", "color_by": "outcome", "colors": {"passed": "blue"}},
            ValueError,
            "mutually exclusive",
        ),
    ],
)
def test_invalid_observation_color_options_fail_on_builder_and_mapping_paths(options, error, message):
    with pytest.raises(error, match=message):
        col.sparkline("series", **options)
    with pytest.raises(error, match=message):
        EvidentialTable(
            [{"series": [1]}], columns=[{"name": "series", "viz": "sparkline", "sparkline_options": options}]
        )


@pytest.mark.parametrize(("color", "message"), [("red", "mutually exclusive"), ("@ink", "already specifies")])
def test_mapping_rejects_conflicting_color_column_options(color, message):
    with pytest.raises(ValueError, match=message):
        EvidentialTable(
            [{"series": [1]}],
            columns=[
                {
                    "name": "series",
                    "viz": "sparkline",
                    "sparkline_options": {"color": color, "color_column": "paint"},
                }
            ],
        )


@pytest.mark.parametrize("paint", [[], ["red"], ["red", "blue", "green"]])
def test_unequal_known_lengths_fail_at_construction_and_on_update(paint):
    valid = [{"series": [1, None], "paint": ["red", None]}]
    invalid = [*valid, {"series": [1, None], "paint": paint}]
    column = col.sparkline("series", color="@paint")
    with pytest.raises(ValueError, match=rf"'series' has 2 observations.*'paint' has {len(paint)} entries on row 2"):
        EvidentialTable(invalid, columns=[column])
    table = EvidentialTable(valid, columns=[column])
    with pytest.raises(ValueError, match="on row 2"):
        table.set_data(invalid)
    assert table.rows == valid


def test_color_binding_requires_an_array_when_present_and_allows_missing_values():
    data = [{"series": [1]}, {"series": [2], "paint": None}, {"series": None, "paint": ["red", "blue"]}]
    column = col.sparkline("series", color="@paint")
    table = EvidentialTable(data, columns=[column])
    assert table.rows == data
    with pytest.raises(TypeError, match="color column 'paint' to be an array on row 1"):
        EvidentialTable([{"series": [1], "paint": "red"}], columns=[column])


@pytest.mark.parametrize("opacity", [0, 0.4, 1, (0, 0.6), (0.2, 0.8)])
def test_area_opacity_is_shared_by_factory_fluent_and_mapping(opacity):
    options = {"type": "area", "fill_opacity": opacity}
    for column in (
        col.sparkline("series", type="area", fill_opacity=opacity),
        col.array("series").sparkline(**options),
        {"name": "series", "viz": "sparkline", "sparkline_options": options},
    ):
        table = EvidentialTable([{"series": [0, 3, -2]}], columns=[column])
        assert table.columns[0]["sparkline_options"] == options


@pytest.mark.parametrize("opacity", [-0.1, 1.1, math.nan, math.inf, True, (), (0,), (0, 1, 0), (-1, 1), (0, 2), "fade"])
def test_invalid_area_opacity_fails_on_both_paths(opacity):
    with pytest.raises((ValueError, TypeError)):
        col.sparkline("series", type="area", fill_opacity=opacity)
    with pytest.raises((ValueError, TypeError)):
        EvidentialTable(
            [{"series": [1]}],
            columns=[
                {
                    "name": "series",
                    "viz": "sparkline",
                    "sparkline_options": {"type": "area", "fill_opacity": opacity},
                }
            ],
        )


@pytest.mark.parametrize("style", ["line", "bar", "points", "change"])
def test_fill_opacity_is_area_only(style):
    with pytest.raises(ValueError, match="fill_opacity requires"):
        col.sparkline("series", type=style, fill_opacity=0.4)


def test_changing_area_style_requires_removing_area_only_options():
    area = col.sparkline("series", type="area", fill_opacity=(0, 0.5))
    with pytest.raises(ValueError, match="fill_opacity requires"):
        area.sparkline(type="line")


@pytest.mark.parametrize("style", ["line", "area", "bar", "points", "change"])
def test_fluent_factory_and_mapping_gradients_share_one_color_declaration(style):
    colors = {"color_scale": ["red", "gray", "blue"], "min": -4, "max": 9, "midpoint": 0}
    columns = [
        col.sparkline("series", type=style).color(scale=["red", "gray", "blue"], min=-4, max=9, midpoint=0),
        col.array("series").color(scale=["red", "gray", "blue"], min=-4, max=9, midpoint=0).sparkline(type=style),
        {
            "name": "series",
            "type": "array",
            "viz": "sparkline",
            "sparkline_options": {"type": style},
            "color_options": colors,
        },
    ]
    for column in columns:
        spec = EvidentialTable([{"series": [-3, 0, 8]}], columns=[column]).columns[0]
        assert spec["viz"] == "sparkline"
        assert spec["sparkline_options"] == {"type": style}
        assert spec["color_options"] == colors


def test_gradient_refinement_copies_palettes_and_stops_without_mutating_base():
    base = col.sparkline("series", type="area")
    palette = ["red", "blue"]
    refined = base.color(scale=palette).color(min=-5, max=5)
    palette[0] = "green"
    assert "color_options" not in base
    assert refined["color_options"] == {"color_scale": ["red", "blue"], "min": -5, "max": 5}
    stops = [{"value": -5, "color": "red"}, {"value": 5, "color": "blue"}]
    explicit = base.color(stops=stops)
    stops[0]["color"] = "green"
    assert explicit["color_options"]["color_stops"][0]["color"] == "red"
    assert base.color()["viz"] == "sparkline"


@pytest.mark.parametrize("style", ["line", "area", "bar", "points", "change"])
def test_legacy_gradient_keywords_remain_available_for_all_styles(style):
    column = col.sparkline("series", type=style, color_scale="viridis", color_domain=(-4, 9))
    assert column["sparkline_options"]["color_scale"] == "viridis"
    assert EvidentialTable([{"series": [1]}], columns=[column]).columns[0]["viz"] == "sparkline"


@pytest.mark.parametrize(
    "colors",
    [
        {"color_scale": "unknown"},
        {"color_scale": ["red"]},
        {"color_scale": ["red", ""]},
        {"min": math.nan},
        {"max": math.inf},
        {"midpoint": math.inf},
        {"min": 2, "max": 1},
        {"min": 1, "max": 1},
        {"conditional_colors": "paint"},
        {"scale_column": "other"},
        {"color_stops": [{"value": 0, "color": "red"}]},
        {"color_stops": [{"value": 0, "color": "red"}, {"value": 0, "color": "blue"}]},
        {"color_stops": [{"value": 0, "color": "red"}, {"value": math.inf, "color": "blue"}]},
    ],
)
def test_invalid_gradients_fail_on_builder_and_mapping_paths(colors):
    arguments = {
        "scale" if key == "color_scale" else "stops" if key == "color_stops" else key: value
        for key, value in colors.items()
    }
    with pytest.raises((ValueError, TypeError)):
        col.sparkline("series").color(**arguments)
    with pytest.raises((ValueError, TypeError)):
        EvidentialTable(
            [{"series": [1]}],
            columns=[
                {
                    "name": "series",
                    "viz": "sparkline",
                    "color_options": colors,
                }
            ],
        )


def test_ambiguous_colors_and_change_neutral_conflicts_are_rejected():
    with pytest.raises(ValueError, match="mutually exclusive"):
        col.sparkline("series", color="red").color(scale="viridis")
    with pytest.raises(ValueError, match="Conflicting.*scales"):
        col.sparkline("series", color_scale="viridis").color(scale="magma")
    with pytest.raises(ValueError, match="Conflicting.*bounds"):
        col.sparkline("series", color_scale="viridis", color_domain=(-2, 2)).color(min=-3)
    with pytest.raises(ValueError, match="steady"):
        col.sparkline("series", type="change", steady=(-1, 1)).color(scale="RdBu", min=0)
    with pytest.raises(ValueError, match="midpoint.*steady"):
        col.sparkline("series", type="change").color(scale="RdBu", midpoint=1)


def test_shared_domains_support_the_same_palette_for_sparkline_and_scalar_cells():
    shared = domain.numeric("temperature").bounds(-10, 30).palette("RdBu").midpoint(0)
    table = EvidentialTable(
        [{"series": [-5, 0, 20], "value": 0}],
        columns=[
            col.sparkline("series", type="line").domain(shared),
            col.number("value").color(scale="RdBu").domain(shared),
        ],
    )
    assert table.columns[0]["domain"] == table.columns[1]["domain"]
    with pytest.raises(ValueError, match="constant sparkline"):
        EvidentialTable([{"series": [1]}], columns=[col.sparkline("series", color="red").domain(shared)])
