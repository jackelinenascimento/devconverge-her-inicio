# Remove fundo branco/quase-branco de logos PNG (torna transparente).
# Uso: python scripts/remove-white-bg.py <arquivo.png> [<arquivo.png> ...]
# Guarda o original em assets/logos/_orig/ na primeira execução.
import sys
from pathlib import Path

from PIL import Image

THRESHOLD = 250  # canais RGB acima disso viram transparentes
SOFT = 244       # entre SOFT e THRESHOLD: alpha parcial (borda suave)


def process(path: Path) -> None:
    backup = path.parent / "_orig" / path.name
    backup.parent.mkdir(exist_ok=True)
    if not backup.exists():
        backup.write_bytes(path.read_bytes())

    img = Image.open(backup).convert("RGBA")
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            low = min(r, g, b)
            if low >= THRESHOLD:
                px[x, y] = (r, g, b, 0)
            elif low >= SOFT:
                # transição suave: quanto mais claro, mais transparente
                alpha = int(a * (THRESHOLD - low) / (THRESHOLD - SOFT))
                px[x, y] = (r, g, b, alpha)
    img.save(path)
    print(f"ok: {path.name}")


for arg in sys.argv[1:]:
    process(Path(arg))
