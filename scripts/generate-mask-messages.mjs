import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const catalogs = JSON.parse(
    execFileSync(
        process.env.PHP_BINARY ?? 'php',
        [
            '-r',
            '$root = $argv[1]; $catalogs = []; foreach (["en", "es", "pt_BR"] as $locale) { $catalogs[$locale] = (require $root."/lang/".$locale."/mask.php")["errors"]; } echo json_encode($catalogs, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);',
            root,
        ],
        { encoding: 'utf8' },
    ),
);
const keys = Object.keys(catalogs.en).sort();
for (const [locale, messages] of Object.entries(catalogs)) {
    if (
        JSON.stringify(Object.keys(messages).sort()) !== JSON.stringify(keys) ||
        Object.values(messages).some((message) => typeof message !== 'string' || !message.trim())
    ) {
        throw new Error(`The ${locale} mask catalog must contain all English error keys.`);
    }
}

const target = new URL('../resources/js/masked-input/messages.generated.json', import.meta.url);
const output = `${JSON.stringify(catalogs.en, null, 2)}\n`;
if (process.argv.includes('--check')) {
    if (readFileSync(target, 'utf8') !== output)
        throw new Error(
            'Mask defaults differ from Laravel translations. Run npm run translations:generate.',
        );
} else {
    writeFileSync(target, output);
}
