"""Join one independently built application to the reviewed gh-pages guide."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

SOURCE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SOURCE))
from catalog import STYLES
GUIDE = {"guide/" + name for name in ("index.html", "styles.css", "entries.js", "course.js", "app.js")}
META = {"agent.json", "llms.txt", "llms-full.txt"}
EXTRA = GUIDE | META
MARK = "\n// Quiz replay\n"


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def require(condition, message):
    if not condition:
        raise ValueError(message)


def assemble(folder):
    root = folder.absolute()
    require(root.resolve(strict=True) == root and root.is_dir() and root != SOURCE,
            "Use the staged public directory")
    files = set()
    for path in root.rglob("*"):
        require(path.resolve() == path and not path.is_symlink() and
                not path.is_junction() and path.is_relative_to(root), "Links are not release files")
        if path.is_dir():
            continue
        require(path.is_file() and path.stat().st_nlink == 1, "Use independent file copies")
        files.add(path.relative_to(root).as_posix())
    manifest = root / "release.sha256"
    lines = manifest.read_text(encoding="utf-8").splitlines()
    listed = {}
    for line in lines:
        stamp, path = line.split("  ", 1)
        require(path in files and path not in listed and re.fullmatch("[0-9a-f]{64}", stamp),
                "Check application inventory")
        listed[path] = stamp
    require(len(listed) == 926 and files == set(listed) | EXTRA | {manifest.name}
            and not EXTRA.intersection(listed) and manifest.name not in listed,
            "Start with one fresh application build and the listed guide files")
    for rel, expected in listed.items():
        require(sha(root / rel) == expected, "Recheck " + rel)
    for name in META:
        require(sha(root / name) == sha(SOURCE / name), "Refresh " + name)
    require((root / ".nojekyll").read_bytes() == b"", "Expected an empty .nojekyll")
    def replay(*args):
        output = subprocess.run(["node", "tools/round.mjs", *args], cwd=SOURCE,
                                capture_output=True, check=True, timeout=20)
        return json.loads(output.stdout)

    def module(name):
        text = (root / "assets" / name).read_text(encoding="utf-8").strip()
        require(text.startswith("export default ") and text.endswith(";"), "Check " + name)
        return json.loads(text.removeprefix("export default ")[:-1])

    cards = module("cards-invite.mjs")["cards"]
    deck = module("questions-v2.mjs")
    pools = json.loads((SOURCE / "src/pools.json").read_bytes())
    require(deck["pools"] == pools and deck["questions"] == json.loads(
        (SOURCE / "src/questions.json").read_bytes()), "Check quiz version")
    samples = replay("demo")
    samples["lights"] = replay("options", "q02")
    samples["names"] = replay("pair", "0005", "2978")
    samples["roles"] = {}
    chosen = ["0055", "0190", "1105", "0223", "0206", "1144", "1156", "1053"]
    for key, role_id in zip(samples["dinner"]["choices"] + samples["lights"]["choices"], chosen, strict=True):
        style = key["style"]
        card = cards[role_id]
        require(role_id in pools[style] and STYLES[style] == card["style"]
                and key["candidates"] == len(pools[style]), "Review sample " + role_id)
        samples["roles"][style] = {
            "id": role_id, "name": card["name"], "group": card["style"], "count": len(pools[style]),
        }
    require(sum(r["count"] for r in samples["roles"].values()) == 427, "Expected all eight styles")
    require(cards["0005"]["name"] == cards["2978"]["name"], "Check namesake example")
    require(samples["next"]["style"] == "plan" and samples["swapped"]["style"] == "connect",
            "Tie rule changed")
    course = root / "guide/course.js"
    metadata = course.read_text(encoding="utf-8").split(MARK, 1)[0].rstrip()
    require(metadata.startswith("window.COURSE"), "Check guide metadata")
    html_file = root / "index.html"
    old = 'id="walkthrough" href="./agent-guide.md"'
    new = 'id="walkthrough" href="./guide/"'
    html = html_file.read_text(encoding="utf-8")
    require(html.count(old) == 1 and "https://yuxuan6426.github.io/CountyUkiyoe/" in html,
            "Expected the Pages application build")
    payload = "window.PRODUCT_DATA = " + json.dumps(samples, ensure_ascii=False) + ";\n"
    course.write_text(metadata + MARK + payload, encoding="utf-8", newline="\n")
    html_file.write_text(html.replace(old, new), encoding="utf-8", newline="\n")
    checks = [f"{sha(root / path)}  {path}\n" for path in sorted(files - {manifest.name})]
    manifest.write_text("".join(checks), encoding="utf-8", newline="\n")
    print(f"Checked {len(listed)} build files and {len(EXTRA)} guide files.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", type=Path)
    assemble(parser.parse_args().stage)
