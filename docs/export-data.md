# Canonical dataset format

PlotDigitizer writes the v2.1 long-form dataset as CSV, XLSX and JSON. Select **导出 → JSON → 导出文件** to download the selected pages and data types. For a ZIP export, read `manifest.json` and use its `canonical.json` field to find the dataset member. Older ZIP files expose the same rows via `canonical.csv` or the `Data` sheet of `canonical.xlsx`.

The JSON document contains `schema_version`, `source_name` and `records`. A source name is the imported filename when available, so keep your own document identifier if several sources share a name. The [JSON Schema](dataset-v2.1.schema.json) describes the envelope and every record field.

| Field | Meaning |
| --- | --- |
| `page`, `plot_id`, `plot_name` | Page number starts at 1. Use the page number and plot ID together to group records from the same figure. |
| `series_id`, `series_name`, `point_id`, `point_index`, `label` | Series and point identifiers, display names and order within the data type. Standalone points use the `points` series. |
| `data_type` | `point` is a standalone digitized point. `curve_control` is a point used to construct a curve. `curve_interpolated` is a generated sample from that curve. |
| `x_value`, `y_value` | Numeric values in the calibrated data space. JSON preserves stored precision by default and uses numeric values even when rounding is selected. |
| `x_label`, `x_scale`, `x_log_input_mode`, `x_formula` and Y equivalents | Axis labels, calibration mode, logarithmic calibration input mode and custom formula where applicable. Text fields can be empty. |
| `interpolation` | `linear` or `smooth` for curve records. Standalone points have an empty value. |
| `quality_flags` | A semicolon-delimited string, shared with CSV, XLSX and JSON. `outside-calibration` marks a point beyond the calibrated pixel bounds. In v2.2, flags also describe provenance (such as `curve-control`) and review risks. An empty string in older exports means no flags were recorded. |

```python
import json
from pathlib import Path

dataset = json.loads(Path("figure.json").read_text(encoding="utf-8"))
for record in dataset["records"]:
    if record["data_type"] == "curve_control" and not set(record["quality_flags"].split(";")) & {"outside-calibration", "low-confidence", "needs-review", "extrapolated", "duplicate-x", "near-axis", "near-legend-or-text"}:
        print(record["page"], record["plot_id"], record["series_id"], record["x_value"], record["y_value"])
```

Use the data type to distinguish collected points from reconstructed samples when analyzing extracted data. Keep the source figure and `.plotdigitizer` project for checking geometry and calibration.

## Evidence report (v2.2)

The canonical schema remains v2.1. XLSX includes an `Evidence` sheet; ZIP includes `evidence/evidence_report.json`, referenced by the manifest’s `evidence_report` field. It summarizes calibration issues, data origin, point counts and per-plot review status. An accepted status is not a guarantee of scientific accuracy. A missing source hash is represented as null.
