"""Verifica el artefacto público sin dependencias, red ni acceso a credenciales.

Para actualizar huellas: python tools/verificar_publicacion.py --inventario
Solo recalcula los nombres ya aprobados en el manifiesto; no añade archivos.
"""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import csv
import hashlib
import io
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
BASE = "/tarjeta-ciudadana-demo/"
MANIFEST = ROOT / "SHA256_PUBLICACION.txt"


class HTML(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.ids = [], []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.append(a["id"])
        for key in ("href", "src", "poster"):
            if a.get(key):
                self.links.append(a[key])
        if tag == "img":
            assert "alt" in a, "Imagen sin texto alternativo"


def manifest():
    rows = {}
    for line in MANIFEST.read_text("utf-8").splitlines():
        digest, name = line.split("  ", 1)
        assert re.fullmatch(r"[0-9a-f]{64}", digest)
        assert name.startswith("public/") and ".." not in name.split("/")
        assert name not in rows, "Nombre duplicado en el manifiesto"
        rows[name] = digest
    assert rows, "Manifiesto vacío"
    return rows


def main(update=False):
    expected = manifest()
    actual = {}
    for p in PUBLIC.rglob("*"):
        assert not p.is_symlink() and not p.is_junction(), "Enlace en public"
        assert p.resolve().is_relative_to(PUBLIC.resolve()), "Ruta fuera de public"
        if p.is_file():
            name = p.relative_to(ROOT).as_posix()
            assert p.stat().st_nlink == 1, "Enlace físico en public"
            assert all(not x.startswith(".") for x in p.relative_to(PUBLIC).parts)
            assert p.suffix.lower() in {".html", ".css", ".js", ".txt", ".mp4", ".png", ".webp", ".pdf", ".srt", ".vtt", ".svg"}
            actual[name] = p
    assert set(actual) == set(expected), "Archivos no previstos o ausentes: " + str(sorted(set(actual) ^ set(expected)))
    assert len({n.casefold() for n in actual}) == len(actual), "Conflicto de mayúsculas"
    rows = []
    for name, p in sorted(actual.items()):
        data = p.read_bytes()
        digest = hashlib.sha256(data).hexdigest()
        if not update:
            assert digest == expected[name], "Huella distinta: " + name
        assert len(data) < 25 * 1024 * 1024, "Archivo demasiado grande: " + name
        assert not re.search(rb"(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----|eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,})", data), "Posible secreto: " + name
        if p.suffix in {".html", ".css", ".js", ".txt", ".srt", ".vtt", ".svg"}:
            text = data.decode("utf-8")
            assert not re.search(r"localhost|127\.0\.0\.1|DATABASE_URL|C:\\Users|/api/v1", text, re.I), "Referencia interna: " + name
            # La URI del espacio de nombres SVG no realiza conexiones de red.
            resource_text = text.replace('xmlns="http://www.w3.org/2000/svg"', '') if p.suffix == '.svg' else text
            assert not re.search(r"https?://|wss?://", resource_text, re.I), "Referencia remota: " + name
        if p.suffix == ".html":
            doc = HTML()
            doc.feed(text)
            assert len(doc.ids) == len(set(doc.ids)), "ID duplicado: " + name
            for link in doc.links:
                url = urlsplit(link)
                assert not url.scheme and not url.netloc, "Enlace externo: " + name
                path = unquote(url.path)
                if path.startswith("/"):
                    assert path.startswith(BASE), "Enlace fuera del proyecto: " + name
                    target = PUBLIC / path[len(BASE):]
                else:
                    target = p.parent / path if path else p
                if target.is_dir():
                    target /= "index.html"
                target = target.resolve()
                assert target.is_relative_to(PUBLIC.resolve()) and target.is_file(), "Enlace roto: " + name + " → " + link
                assert target.relative_to(ROOT.resolve()).as_posix() in actual, "Mayúsculas incorrectas: " + name
                if url.fragment and target.suffix == ".html":
                    other = HTML()
                    other.feed(target.read_text("utf-8"))
                    assert url.fragment in other.ids, "Ancla inexistente: " + name
        rows.append((name, len(data), digest))
    assert sum(row[1] for row in rows) < 1024 ** 3, "Sitio superior a 1 GiB"
    if update:
        MANIFEST.write_text("".join(d + "  " + n + "\n" for n, size, d in rows), "utf-8", newline="\n")
        out = io.StringIO(newline="")
        writer = csv.writer(out, lineterminator="\n")
        writer.writerow(["archivo_publico", "bytes", "sha256"])
        writer.writerows((n[7:], size, d) for n, size, d in rows)
        (ROOT / "INVENTARIO_PUBLICACION.csv").write_text(out.getvalue(), "utf-8-sig", newline="")
    print(f"Correcto: {len(rows)} recursos aprobados; {sum(r[1] for r in rows)/1048576:.2f} MiB. Solo public/.")


if __name__ == "__main__":
    assert sys.argv[1:] in ([], ["--inventario"]), "Argumentos no admitidos"
    main(update="--inventario" in sys.argv)
