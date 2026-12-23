import re

from extract.strings.inventory import inventory

api_parameters = "include|extend|fields|ids|limit|omit|relate|views|art|filter|sparseLimit|overrideLimit|associate|displayFilter"
api_marker = re.compile(rf"amp-api|/v1/(catalog|me|social|editorial|storefronts|recommendations)|^v1/|^({api_parameters})\[|^format\[resources\]$")
strong_api_marker = re.compile(rf"amp-api|/v1/(catalog|me|editorial|social|storefronts)|^({api_parameters})\[[a-z]")


def markers_in(memory, image):
    return sorted(text for text in inventory(memory, image) if api_marker.search(text))


def image_markers(memory, image):
    hits = markers_in(memory, image)
    return {"markers": hits} if hits else None


def has_strong_marker(row):
    return "error" not in row and any(strong_api_marker.search(marker) for marker in row["markers"])
