query_item_api = "URLQueryItem(name:value:)"

swift_url_apis = {
    "10Foundation12URLQueryItemV4name5value": query_item_api,
    "10Foundation13URLComponentsV4pathSSvs": "URLComponents.path=",
    "10Foundation3URLV22appendingPathComponent": "URL.appendingPathComponent",
    "10Foundation3URLV9appending4path": "URL.appending(path:)",
    "10Foundation3URLV6string": "URL(string:)",
    "10Foundation13URLComponentsV6string": "URLComponents(string:)",
}

objc_url_apis = {
    "objc:URLWithString:": ("URLWithString:", [2]),
    "objc:URLWithString:relativeToURL:": ("URLWithString:relativeToURL:", [2]),
    "objc:initWithString:": ("initWithString:", [2]),
    "objc:componentsWithString:": ("componentsWithString:", [2]),
    "objc:queryItemWithName:value:": ("queryItemWithName:value:", [2, 3]),
    "objc:initWithName:value:": ("initWithName:value:", [2, 3]),
    "objc:setPath:": ("setPath:", [2]),
    "objc:URLByAppendingPathComponent:": ("URLByAppendingPathComponent:", [2]),
    "objc:URLByAppendingPathComponent:isDirectory:": ("URLByAppendingPathComponent:", [2]),
    "objc:mapPropertyKey:toPayloadKeyPath:": ("mapPropertyKey:toPayloadKeyPath:", [2, 3]),
    "objc:mapPropertyKey:toPayloadKeyPaths:valueTransformer:": ("mapPropertyKey:toPayloadKeyPaths:", [2, 3]),
    "objc:mapPropertyKey:toPayloadKeyPaths:valueTransformerFunction:": ("mapPropertyKey:toPayloadKeyPaths:", [2, 3]),
    "objc:setValue:forHTTPHeaderField:": ("setValue:forHTTPHeaderField:", [2, 3]),
}


def url_api(name):
    if name.startswith("objc:"):
        entry = objc_url_apis.get(name)
        return entry[0] if entry else None
    return next((label for key, label in swift_url_apis.items() if key in name), None)


def api_kind(api):
    if "mapPropertyKey" in api:
        return "mapping"
    if "HTTPHeaderField" in api:
        return "header"
    return "query" if api in (query_item_api, "queryItemWithName:value:", "initWithName:value:") else "path"
