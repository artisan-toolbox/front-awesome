import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { translationExport } from './vite-translations.mjs';

const internalWebAwesome = '#front-awesome-webawesome';
const internalProWebAwesome = '#front-awesome-webawesome-pro';
const corePackage = '@awesome.me/webawesome';
const proPackage = '@web.awesome.me/webawesome-pro';
const localeModule = 'virtual:front-awesome/web-awesome-locales';
const resolvedLocaleModule = `\0${localeModule}`;
const richTextEditorModule = 'components/rich-text-editor/rich-text-editor.js';
const missingRichTextEditorModule = '\0front-awesome:missing-rich-text-editor';
const unavailableCoreComponent = 'virtual:front-awesome/web-awesome-3.15/';
const coreComponentsSince315 = [
    'code-highlighter',
    'counter',
    'lightbox',
    'lightbox-item',
    'number-ticker',
];

function findDist(requireFromApp, packageName, required = false) {
    try {
        return resolve(dirname(requireFromApp.resolve(`${packageName}/package.json`)), 'dist');
    } catch (error) {
        if (
            !required &&
            error instanceof Error &&
            'code' in error &&
            error.code === 'MODULE_NOT_FOUND'
        ) {
            return undefined;
        }

        throw error;
    }
}

export function frontAwesome({ webAwesome, translations = false } = {}) {
    let licensedDist;
    let selectedDist;
    const exporter = translations ? translationExport(translations) : undefined;
    return {
        name: 'front-awesome:web-awesome',
        enforce: 'pre',
        async config(config) {
            await exporter?.start(resolve(config.root ?? '.'));
            const requireFromApp = createRequire(resolve(config.root ?? '.', 'package.json'));
            licensedDist = findDist(requireFromApp, proPackage, webAwesome === 'pro');
            const proDist = webAwesome === 'core' ? undefined : licensedDist;
            const dist = proDist ?? findDist(requireFromApp, corePackage);
            selectedDist = dist;

            const alias = {};
            if (dist) {
                for (const component of coreComponentsSince315) {
                    const path = `components/${component}/${component}.js`;
                    if (!existsSync(resolve(dist, path))) {
                        alias[`${internalWebAwesome}/${path}`] =
                            unavailableCoreComponent + component;
                    }
                }
                alias[internalWebAwesome] = dist;
            }

            return {
                resolve: dist ? { alias } : undefined,
                optimizeDeps: {
                    // Keep app and package custom elements in the same module graph in development.
                    exclude: [
                        '@artisan-toolbox/front-awesome',
                        internalWebAwesome,
                        proDist ? proPackage : corePackage,
                    ],
                },
            };
        },
        resolveId(source) {
            if (source === localeModule) return resolvedLocaleModule;
            if (source.startsWith(unavailableCoreComponent)) return `\0${source}`;
            if (!source.startsWith(`${internalProWebAwesome}/`)) return;
            if (!licensedDist) {
                const component = source.split('/')[2] ?? 'This component';
                throw new Error(
                    `Front Awesome ${component} requires Web Awesome Pro. Install @web.awesome.me/webawesome-pro with your licensed registry configuration before importing this component.`,
                );
            }
            const path = source.slice(internalProWebAwesome.length + 1);
            const resolved = resolve(licensedDist, path);
            if (path === richTextEditorModule && !existsSync(resolved))
                return missingRichTextEditorModule;
            return resolved;
        },
        async load(id) {
            if (id === missingRichTextEditorModule) {
                return 'throw new Error("Front Awesome RichTextEditor requires Web Awesome Pro 3.15.0 or later.");';
            }
            if (id.startsWith(`\0${unavailableCoreComponent}`)) {
                const component = id.slice(unavailableCoreComponent.length + 1);
                return `throw new Error(${JSON.stringify(
                    `Front Awesome wa-${component} requires Web Awesome 3.15.0 or later in the selected edition.`,
                )});`;
            }
            if (id !== resolvedLocaleModule) return;
            const translations = selectedDist ? resolve(selectedDist, 'translations') : undefined;
            const files = translations
                ? await readdir(translations).catch((error) => {
                      if (error.code === 'ENOENT') return [];
                      throw error;
                  })
                : [];
            const loaders = files
                .filter((file) => file.endsWith('.js'))
                .sort()
                .map((file) => {
                    const [locale] = Intl.getCanonicalLocales(
                        file.slice(0, -3).replaceAll('_', '-'),
                    );
                    return `${JSON.stringify(locale)}: () => import(${JSON.stringify(resolve(translations, file).replaceAll('\\', '/'))})`;
                });
            return `export default {${loaders.join(',\n')}};`;
        },
        configureServer(server) {
            exporter?.watch(server);
        },
        closeBundle() {
            return exporter?.close();
        },
        configResolved(config) {
            for (const plugin of config.plugins) {
                if (plugin.name !== 'vite:vue' || !plugin.api?.options) {
                    continue;
                }

                const options = plugin.api.options;
                const { template = {} } = options;
                const { compilerOptions = {} } = template;
                const { isCustomElement } = compilerOptions;

                plugin.api.options = {
                    ...options,
                    template: {
                        ...template,
                        compilerOptions: {
                            ...compilerOptions,
                            isCustomElement: (tag) =>
                                isCustomElement?.(tag) || tag.startsWith('wa-'),
                        },
                    },
                };
            }
        },
    };
}
