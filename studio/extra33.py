"""Secondary listings via Boatlas only. No requests to the linked brokers."""
import json
import re
from concurrent.futures import ThreadPoolExecutor
from urllib.request import urlopen

SOURCE = "https://boatlas.se/bostad/vastra-gotalands-lan/hjo"
PATH = r"https://boatlas\.se/annons/vastra-gotalands-lan/hjo/[a-z0-9-]+"
BROKERS = {"Svensk Fastighetsförmedling": "https://www.svenskfast.se/hus/vastra-gotaland/hjo/",
           "SkandiaMäklarna": "https://www.skandiamaklarna.se/hitta-hem/villa/hjo/",
           "Mäklarhuset": "https://www.maklarhuset.se/bostad/sverige/vastra-gotaland/hjo/"}


def _data(url):
    with urlopen(url, timeout=5) as f:
        text = f.read().decode("utf-8")
    return [json.loads(x) for x in re.findall(r'application/ld\+json">(.*?)</script>', text, re.S)]


def _positive(v):
    if type(v) in (float, int) and 0 < v < 1e10:
        return float(v)


def _house(url):
    nodes = {item["@type"]: item for doc in _data(url) for item in doc.get("@graph", [])}
    house = nodes.get("SingleFamilyResidence", {})
    listing = nodes.get("RealEstateListing", {})
    offer = listing.get("offers") or {}
    broker = (offer.get("seller") or {}).get("name")
    direct = offer.get("url") or ""
    postal = house.get("address") or {}
    if (broker not in BROKERS or not direct.startswith(BROKERS[broker])
            or listing.get("url") != url or house.get("accommodationCategory") != "Villa"
            or postal.get("addressLocality") != "Hjo" or not postal.get("streetAddress")
            or offer.get("availability") != "https://schema.org/InStock"
            or offer.get("priceCurrency") != "SEK"
            or not offer.get("businessFunction", "").endswith("#Sell")):
        return None
    geo = house.get("geo") or {}
    lat, lon = _positive(geo.get("latitude")), _positive(geo.get("longitude"))
    if not (lat and lon and 58.2 < lat < 58.4 and 14.1 < lon < 14.4):
        lat = lon = None
    p = _positive(offer.get("price"))
    area = house.get("floorSize") or {}
    return dict(address=postal["streetAddress"], price=int(p) if p and p.is_integer() else None,
                area=_positive(area.get("value")) if area.get("unitCode") == "MTK" else None,
                rooms=_positive(house.get("numberOfRooms")), url=direct,
                broker=broker + " via Boatlas", lat=lat, lon=lon)


def fetch():
    entries = next(d["itemListElement"] for d in _data(SOURCE) if d.get("@type") == "ItemList")
    urls = list(dict.fromkeys(x["url"] for x in entries if re.fullmatch(PATH,x.get("url",""))))[:12]
    with ThreadPoolExecutor(max_workers=3) as pool:
        return [row for row in pool.map(_house, urls) if row]
