from extract.metadata.swiftmeta import SwiftMetadata, coding_key_protocol

resource_keys = {"attributes", "relationships"}


def resource_like_counts(memory, image):
    meta = SwiftMetadata(memory, image)
    resource_like = coding = 0
    for conformance in meta.conformances_to(coding_key_protocol):
        coding += 1
        cases = meta.conformance_enum_cases(conformance)
        if cases and resource_keys <= set(cases[2]):
            resource_like += 1
    return coding, resource_like


def resource_models(memory, image):
    if not image.section("__TEXT.__swift5_proto")[1]:
        return None
    coding, resource_like = resource_like_counts(memory, image)
    return {"codingKeys": coding, "resourceLike": resource_like} if resource_like else None
