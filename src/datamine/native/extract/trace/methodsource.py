default = "Foundation default"
near = "set in direct caller or callee"
same_function = "set in same (async) function"
on_request = "set on request"
from_enum = "MusicDataRequest.Method"

weakest_first = (default, near, same_function, on_request, from_enum)


def strength(source):
    return weakest_first.index(source) if source in weakest_first else 0
