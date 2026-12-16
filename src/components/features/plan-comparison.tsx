import { Badge, Button, Card, CardContent, Icon, SmartLink } from "@/components/primitives";
import type { PlansData } from "@/lib/schema";
import { cn } from "@/lib/utils";

type PlanComparisonProps = {
  data: PlansData;
  recommendedLabel: string;
  featureHeader: string;
  externalLabel: string;
};

/**
 * Responsive plan/program comparison block:
 * - Mobile (<md): stacked playful cards so nothing overflows at 360px.
 * - Desktop (>=md): full side-by-side comparison table with highlighted recommended column.
 */
export function PlanComparison({
  data,
  recommendedLabel,
  featureHeader,
  externalLabel,
}: PlanComparisonProps) {
  const { rows, plans } = data;

  return (
    <>
      {/* Mobile stacked comparison cards */}
      <div className="grid gap-5 md:hidden">
        {plans.map((plan) => (
          <Card
            key={plan.slug}
            className={cn(
              "rounded-2xl border-2 shadow-sm",
              plan.highlight ? "border-primary bg-card shadow-md" : "border-border bg-card",
            )}
          >
            <CardContent className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground">{plan.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{plan.summary}</p>
                </div>
                {plan.highlight ? (
                  <Badge className="shrink-0 rounded-full px-3 py-1 text-xs font-bold">
                    {plan.badge ?? recommendedLabel}
                  </Badge>
                ) : null}
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="font-heading text-2xl font-bold text-primary">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>

              <dl className="divide-y text-sm">
                {rows.map((row) => (
                  <div key={row.key} className="flex items-center justify-between gap-4 py-2">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="text-right font-semibold text-foreground">{plan.values[row.key] ?? "—"}</dd>
                  </div>
                ))}
              </dl>

              <Button
                asChild
                variant={plan.highlight ? "default" : "outline"}
                className="h-11 w-full rounded-full font-bold"
              >
                <SmartLink href={plan.ctaHref} externalLabel={externalLabel}>
                  {plan.ctaLabel}
                  <Icon name="arrow-right" className="size-4" />
                </SmartLink>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Desktop comparison table */}
      <div className="hidden overflow-hidden rounded-3xl border-2 bg-card shadow-sm md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b bg-muted/40">
              <th scope="col" className="w-1/4 p-5 font-heading text-base font-bold text-foreground">
                {featureHeader}
              </th>
              {plans.map((plan) => (
                <th
                  key={plan.slug}
                  scope="col"
                  className={cn(
                    "p-5 align-top",
                    plan.highlight && "bg-primary/5",
                  )}
                >
                  <div className="space-y-2">
                    {plan.highlight ? (
                      <Badge className="rounded-full px-3 py-0.5 text-xs font-bold">
                        {plan.badge ?? recommendedLabel}
                      </Badge>
                    ) : null}
                    <div className="font-heading text-xl font-bold text-foreground">{plan.name}</div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-heading text-2xl font-bold text-primary">{plan.price}</span>
                      <span className="text-xs font-normal text-muted-foreground">{plan.period}</span>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((row) => (
              <tr key={row.key} className="transition-colors hover:bg-muted/20">
                <th scope="row" className="p-4 pl-5 text-sm font-semibold text-muted-foreground">
                  {row.label}
                </th>
                {plans.map((plan) => (
                  <td
                    key={plan.slug}
                    className={cn(
                      "p-4 text-sm font-semibold text-foreground",
                      plan.highlight && "bg-primary/5",
                    )}
                  >
                    {plan.values[row.key] ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="p-5" />
              {plans.map((plan) => (
                <td key={plan.slug} className={cn("p-5", plan.highlight && "bg-primary/5")}>
                  <Button
                    asChild
                    variant={plan.highlight ? "default" : "outline"}
                    className="h-11 w-full rounded-full font-bold"
                  >
                    <SmartLink href={plan.ctaHref} externalLabel={externalLabel}>
                      {plan.ctaLabel}
                    </SmartLink>
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
