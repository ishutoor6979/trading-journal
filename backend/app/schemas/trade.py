from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from uuid import UUID

class TradeBase(BaseModel):
    symbol: str
    side: str
    quantity: float
    entry_price: float
    exit_price: Optional[float] = None
    pnl: Optional[float] = None
    notes: Optional[str] = None  # ← added this

class TradeCreate(TradeBase):
    pass

class TradeResponse(TradeBase):
    id: UUID
    trade_date: Optional[datetime] = None
    timestamp: Optional[datetime] = None

    class Config:
        from_attributes = True