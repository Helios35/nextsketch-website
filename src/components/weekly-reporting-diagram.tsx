import { ProductBuildDiagram } from "@/components/product-diagrams";
import { WEEKLY_REPORT } from "@/content/diagrams";

/**
 * Weekly reporting (decision-log #91, V4 unit 07): What we do's item 03,
 * the V4 Home board's close-up. **The week's report putting itself
 * together on Monday morning**: the report's window, "This week" pulled
 * in by one automation, "Trends" still being drawn (dashed), "Summary"
 * written by a second, and a timeline from Pull to Chart to Write to
 * Send with today's marker at Monday 7:50, the diagram's one coral
 * emphasis.
 *
 * It is drawn in the product-build composition (`ProductBuildDiagram`,
 * the dormant build-from-scratch drawing of #60) with the board's words,
 * as the board draws it, so no part of the composition is copied.
 *
 * **What it replaced (#57, #60):** four tools whose numbers were pulled
 * into one delivered report, with a toggle button per tool and a cycle
 * that walked them. The controls retired with it, so the diagram is a
 * still `role="img"` named by `WEEKLY_REPORT.label`. Server component;
 * the only motion is the composition's ambient lines (#62).
 */
export function WeeklyReportingDiagram() {
  return <ProductBuildDiagram c={WEEKLY_REPORT} />;
}
