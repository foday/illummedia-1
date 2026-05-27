// In modern Node, globalThis.DOMException is natively supported.
// We export the platform's native DOMException to resolve the deprecation warning.
module.exports = globalThis.DOMException;
