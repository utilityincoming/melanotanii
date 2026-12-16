// Inline script contents are parsed as HTML before they reach a JSON parser.
export function serializeJsonLd(value: object) {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}
