import { ChevronRight, Coins, ShoppingBag } from "lucide-react";
import { Link } from "react-router";
import { useShopSummary } from "~/hooks/useShopSummary";

/**
 * The coins in hand and the way to the shop, which has no other link in the
 * menu: without a currency it says 상점 alone. While it loads, the amount is
 * left blank, so nothing changes places when it comes.
 */
export function BalancePill({
  compact = false,
  onNavigate,
}: {
  compact?: boolean;
  onNavigate?: () => void;
}) {
  const { data } = useShopSummary();
  const currency = data?.has_currency
    ? (data.default_currency ?? data.currencies[0])
    : undefined;
  const balance = currency
    ? (data?.balances.find((b) => b.currencyId === currency.id)?.amount ?? 0)
    : 0;
  const shopOnly = !!data && !currency;
  const formatted = balance.toLocaleString("ko-KR");
  const title = currency ? `${formatted} ${currency.name} · 상점` : "상점";
  const Icon = shopOnly ? ShoppingBag : Coins;

  if (compact) {
    return (
      <Link
        to="/shop"
        title={title}
        className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-border bg-card text-foreground hover:bg-accent transition-colors"
      >
        <Icon className="h-4 w-4" />
      </Link>
    );
  }

  return (
    <Link
      to="/shop"
      title={title}
      onClick={onNavigate}
      className="flex w-full items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-card text-foreground text-sm font-medium hover:bg-accent transition-colors"
    >
      <Icon className="h-4 w-4" />
      {currency && (
        <>
          <span className="tabular-nums">{formatted}</span>
          <span className="text-butter-ink/80">{currency.name}</span>
        </>
      )}
      <span
        className={
          shopOnly ? "" : "ml-auto text-[0.8125rem] text-muted-foreground"
        }
      >
        상점
      </span>
      <ChevronRight
        className={`h-3.5 w-3.5 text-muted-foreground ${shopOnly ? "ml-auto" : "-ml-1"}`}
      />
    </Link>
  );
}
