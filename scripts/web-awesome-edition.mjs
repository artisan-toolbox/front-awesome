import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export function isExportedCoreComponent(exports, name) {
    return (
        exports[`./components/WebAwesome/${name}.vue`] ===
        `./resources/js/components/WebAwesome/${name}.vue`
    );
}

export function usesProLicense(dist, tag) {
    const reference = resolve(dist, `skills/webawesome/references/components/${tag.slice(3)}.md`);
    return /^# .+ \[Pro\]\r?$/m.test(readFileSync(reference, 'utf8').split('\n', 1)[0]);
}

export function requireRichTextEditor(declarations) {
    if (!declarations.some((declaration) => declaration.tagName === 'wa-rich-text-editor'))
        throw new Error('Generating Pro wrappers requires Web Awesome Pro 3.15.0 or later.');
}
