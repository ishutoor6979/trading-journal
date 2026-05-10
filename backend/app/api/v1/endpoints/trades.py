from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.trade import Trade
from app.models.user import User
from app.schemas.trade import TradeCreate, TradeResponse

router = APIRouter()

# ==========================================
# CREATE TRADE
# ==========================================
@router.post("/", response_model=TradeResponse)
def create_trade(
    trade: TradeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    new_trade = Trade(
        **trade.model_dump(),
        user_id=current_user.id
    )

    # calculate PnL
    new_trade.calculate_pnl()

    db.add(new_trade)
    db.commit()
    db.refresh(new_trade)

    return new_trade


# ==========================================
# GET ALL TRADES
# ==========================================
@router.get("/", response_model=List[TradeResponse])
def get_trades(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
    skip: int = 0,
    limit: int = 100
):
    trades = (
        db.query(Trade)
        .filter(Trade.user_id == current_user.id)
        .order_by(Trade.trade_date.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )

    return trades


# ==========================================
# DELETE TRADE
# ==========================================
@router.delete("/{trade_id}")
def delete_trade(
    trade_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    trade = (
        db.query(Trade)
        .filter(Trade.id == trade_id, Trade.user_id == current_user.id)
        .first()
    )

    if not trade:
        raise HTTPException(status_code=404, detail="Trade not found")

    db.delete(trade)
    db.commit()

    return {"message": "Trade deleted successfully"}


# ==========================================
# 🟢 ANALYTICS ENGINE (FIXED + SAFE)
# ==========================================
@router.get("/analytics")
def trade_analytics(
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
    equity_curve = []

    strategy_stats = {}

    peak = 0
    max_drawdown = 0

    win = 0
    loss = 0

    for t in trades:
        pnl = t.pnl or 0
        equity += pnl

        # equity curve
        equity_curve.append({
            "date": t.trade_date.strftime("%Y-%m-%d") if t.trade_date else "",
            "equity": round(equity, 2)
        })

        # SAFE strategy handling (FIXED BUG)
        strat = getattr(t, "strategy", None) or "unknown"

        if strat not in strategy_stats:
            strategy_stats[strat] = {
                "pnl": 0,
                "trades": 0
            }

        strategy_stats[strat]["pnl"] += pnl
        strategy_stats[strat]["trades"] += 1

        # win/loss tracking
        if pnl > 0:
            win += 1
        elif pnl < 0:
            loss += 1

        # drawdown calculation
        peak = max(peak, equity)
        drawdown = peak - equity
        max_drawdown = max(max_drawdown, drawdown)

    return {
        "equity_curve": equity_curve,
        "strategy_stats": strategy_stats,
        "drawdown": {
            "max_drawdown": round(max_drawdown, 2)
        },
        "performance": {
            "wins": win,
            "losses": loss,
            "win_rate": round((win / len(trades)) * 100, 2) if trades else 0
        }
    }