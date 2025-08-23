import zlib from 'node:zlib';
import yaml from 'yaml';
import { promisify } from 'node:util';
const gzipAsync = promisify(zlib.gzip);
export async function stringifyExport(logger, data, filename, format) {
    if (!format || format === 'json-gz') {
        try {
            const dataGz = await gzipAsync(JSON.stringify(data));
            return {
                data: dataGz,
                contentType: 'application/json',
                ...formatAttachmentFilename(filename),
            };
        }
        catch (err) {
            logger.warn(`Failed to gzip data, retrying uncompressed: ${err}`);
            return stringifyExport(logger, data, filename, 'json');
        }
    }
    else if (format === 'json') {
        return {
            data: JSON.stringify(data, undefined, '\t'),
            contentType: 'application/json',
            ...formatAttachmentFilename(filename),
        };
    }
    else if (format === 'yaml') {
        return {
            data: yaml.stringify(data, splitLongPng64Values),
            contentType: 'application/yaml',
            ...formatAttachmentFilename(filename),
        };
    }
    else {
        return null;
    }
}
/**
 * Replacer that splits "png64" values into multiple lines.
 *
 * These are base64 encoded PNGs and can get very long. A length of 60 characters is used to allow
 * for indentation in the YAML.
 *
 * @param key - The key of the value being processed.
 * @param value - The value to be processed.
 * @returns The modified value or the original value if the conditions are not met.
 */
function splitLongPng64Values(key, value) {
    if (key === 'png64' && typeof value === 'string' && value.length > 60) {
        return btoa(atob(value)).replace(/(.{60})/g, '$1\n') + '\n';
    }
    return value;
}
/**
 * Compute a Content-Disposition header specifying an attachment with the
 * given filename.
 */
export function formatAttachmentFilename(filename) {
    function quotedAscii(s) {
        // Boil away combining characters and non-ASCII code points and escape
        // quotes.  Modern browsers don't use this, so don't bother going all-out.
        // Don't percent-encode anything, because browsers don't agree on whether
        // quoted filenames should be percent-decoded (Firefox and Chrome yes,
        // Safari no).
        return ('"' +
            [...s.normalize('NFKD')]
                .filter((c) => '\x20' <= c && c <= '\x7e')
                .map((c) => (c === '"' || c === '\\' ? '\\' : '') + c)
                .join('') +
            '"');
    }
    // The filename parameter is used primarily by legacy browsers.  Strangely, it
    // must be present for at least some versions of Safari to use the modern
    // filename* parameter.
    const quotedFallbackAsciiFilename = quotedAscii(filename);
    const modernUnicodeFilename = encodeURIComponent(filename);
    // return `attachment; filename=${quotedFallbackAsciiFilename}; filename*=UTF-8''${modernUnicodeFilename}`
    return {
        asciiFilename: quotedFallbackAsciiFilename,
        utf8Filename: modernUnicodeFilename,
    };
}
//# sourceMappingURL=Util.js.map