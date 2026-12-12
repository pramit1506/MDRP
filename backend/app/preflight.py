from pathlib import Path

from backend.app.config import ProductionConfig


if __name__ == "__main__":
    ProductionConfig.validate()
    missing = [name for name in dir(ProductionConfig) if name.endswith("_PATH")
               and not Path(getattr(ProductionConfig, name)).is_file()]
    if missing:
        raise SystemExit("Missing trained artifacts: " + ", ".join(missing))
