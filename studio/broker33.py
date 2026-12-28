"""Read the public HusmanHagberg Hjo house list, retaining only active listings."""
import json
import math
import re
from urllib.request import urlopen

HOST = "https://www.husmanhagberg.se"
SOURCE = HOST + "/till-salu/hus/hjo-vastra-gotalands-lan/"


def _positive(value):
    try:
        x = float(str(value).replace(",", "."))
    except ValueError:
        return None
    return x if math.isfinite(x) and x > 0 else None


def _parse(page, municipality="Hjo"):
    script = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', page, re.S)
    if not script:
        raise ValueError("HusmanHagberg saknar läsbar objektlista")
    data = json.loads(script[1])["props"]["pageProps"]
    if (data["matchedCity"]["name"], data["searchType"], data["typeSegment"]) != (municipality, "Kommun", "hus"):
        raise ValueError("Fel kommun eller kategori hos HusmanHagberg")
    links = {path.split("/")[-2]: HOST + path for path in
             re.findall(r'href="(/objekt/[^"/?#]+/[a-zA-Z0-9_-]+/)"', page)}
    out = {}
    estates = data["estateData"]["estates"]
    if not isinstance(estates, list):
        raise ValueError("Ändrat format på HusmanHagbergs objektlista")
    for item in estates:
        a = item.get("address") or {}
        ref = item.get("objectReference")
        address = (a.get("streetAddress") or "").strip()
        if (item.get("statusId") != "ForSale" or item.get("estateType") != "House"
                or item.get("showAsComing") or item.get("isComingLight")
                or a.get("municipality") != municipality or not address or ref not in links):
            continue
        lat, lon = _positive(a.get("latitude")), _positive(a.get("longitude"))
        # Broad plausibility check only. The municipality is verified above.
        if not (lat and lon and 58.08 < lat < 58.53 and 13.95 < lon < 14.57):
            lat = lon = None
        price = _positive(item.get("startingPrice"))
        out[ref] = dict(address=address, price=int(price) if price and price.is_integer() else None,
                        area=_positive(item.get("livingSpace")), rooms=_positive(item.get("numberOfRooms")),
                        url=links[ref], broker="HusmanHagberg", lat=lat, lon=lon)
    return list(out.values())


def fetch():
    with urlopen(SOURCE, timeout=7) as response:
        return _parse(response.read().decode("utf-8"))
