"""Pull every photo from an Unsplash profile into assets/photos.json.

Runs in GitHub Actions (see .github/workflows/unsplash-sync.yml).
Needs the repo secret UNSPLASH_ACCESS_KEY (an Unsplash developer Access Key).
Captions are the photo's Unsplash description, word for word; the place is its
Unsplash location. Edit those on Unsplash and the site follows.
To leave a photo off the site, list its id in assets/photo-overrides.json.
"""
import json, os, sys, urllib.request, urllib.parse, datetime

USER = os.environ.get("UNSPLASH_USER", "alihamza7")
KEY = os.environ.get("UNSPLASH_ACCESS_KEY")
OUT = "assets/photos.json"
OVR = "assets/photo-overrides.json"

if not KEY:
    sys.exit("UNSPLASH_ACCESS_KEY is not set")

def get(page):
    q = urllib.parse.urlencode({"page": page, "per_page": 30, "order_by": "latest"})
    req = urllib.request.Request(
        f"https://api.unsplash.com/users/{USER}/photos?{q}",
        headers={"Authorization": f"Client-ID {KEY}", "Accept-Version": "v1"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)

raw, page = [], 1
while True:
    batch = get(page)
    raw += batch
    if len(batch) < 30 or page > 50:
        break
    page += 1

try:
    over = json.load(open(OVR)).get("photos", {})
except FileNotFoundError:
    over = {}

photos = []
for p in raw:
    o = over.get(p["id"], {})
    if o.get("hidden"):
        continue
    img = p["urls"]["raw"].split("images.unsplash.com/")[-1].split("?")[0]
    loc = (p.get("location") or {}).get("title") or ""
    photos.append({
        "id": p["id"],
        "img": img,
        "title": (p.get("description") or "").strip(),
        "place": loc.strip(),
        "link": p["links"]["html"],
        "w": p.get("width"), "h": p.get("height"),
    })

new = {"user": USER, "photos": photos}
try:
    old = json.load(open(OUT))
    old.pop("updated", None)
except Exception:
    old = None
if old == new:
    print(f"No change ({len(photos)} photos).")
    sys.exit(0)
new["updated"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
json.dump(new, open(OUT, "w"), indent=1)
print(f"Wrote {len(photos)} photos to {OUT}.")
