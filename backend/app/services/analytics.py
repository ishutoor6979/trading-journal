from typing import List, Dict

def calculate_equity_curve(trades: List) -> List[Dict]:
    equity = 0
    curve = []

    for t in sorted(trades, key=lambda x: x.trade_date):
        equity += float(t.pnl or 0)

        curve.append({
            "date": str(t.trade_date),
            "equity": round(equity, 2)
        })

    return curve


def calculate_drawdown(trades: List) -> Dict:
    equity = 0
    peak = 0
    max_dd = 0

    for t in sorted(trades, key=lambda x: x.trade_date):
        equity += float(t.pnl or 0)

        if equity > peak:
            peak = equity

        drawdown = equity - peak
        max_dd = min(max_dd, drawdown)

    return {
        "max_drawdown": round(max_dd, 2)
    }


def strategy_performance(trades: List) -> Dict:
    stats = {}

    for t in trades:
        strat = t.strategy or "UNKNOWN"

        if strat not in stats:
            stats[strat] = {"pnl": 0, "trades": 0}

        stats[strat]["pnl"] += float(t.pnl or 0)
        stats[strat]["trades"] += 1

    return stats