from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.trade import Trade
from app.models.user import User

router = APIRouter()


@router.get("/analytics")
def analytics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    trades = (
        db.query(Trade)
        .filter(Trade.user_id == current_user.id)
        .order_by(Trade.trade_date.asc())
        .all()
    )

    equity = 0
    max_equity = 0
    max_drawdown = 0

    wins = 0
    losses = 0

    equity_curve = []

    strategy_stats = {}

    for t in trades:
        pnl = t.pnl or 0
        equity += pnl

        equity_curve.append({
            "date": t.trade_date,
            "equity": round(equity, 2)
        })

        max_equity = max(max_equity, equity)
        drawdown = max_equity - equity
        max_drawdown = max(max_drawdown, drawdown)

        if pnl > 0:
            wins += 1
        elif pnl < 0:
            losses += 1

        strategy = getattr(t, "strategy", "default")

        if strategy not in strategy_stats:
            strategy_stats[strategy] = {"pnl": 0, "trades": 0}

        strategy_stats[strategy]["pnl"] += pnl
        strategy_stats[strategy]["trades"] += 1

    win_rate = (wins / len(trades) * 100) if trades else 0

    return {
        "equity_curve": equity_curve,
        "total_pnl": round(equity, 2),
        "win_rate": round(win_rate, 2),
        "drawdown": {
            "max_drawdown": round(max_drawdown, 2)
        },
        "strategy_stats": strategy_stats
    }