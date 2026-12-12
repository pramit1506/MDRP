from sqlalchemy import Column, Integer, LargeBinary, String
from backend.database.base import Base


class PrivateHistory(Base):
    __tablename__ = "private_history"

    sequence = Column(Integer, primary_key=True)
    id = Column(String(36), unique=True, nullable=False)
    owner = Column(String(64), index=True, nullable=False)
    ciphertext = Column(LargeBinary, nullable=False)
