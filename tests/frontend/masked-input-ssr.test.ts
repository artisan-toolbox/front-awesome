import {
    createFrontAwesome,
    MaskedInput,
    useMasker,
    useMaskTemplate,
} from '@artisan-toolbox/front-awesome';
import { createLocalization } from '@artisan-toolbox/front-awesome/localization';
import MaskedInputSubpath from '@artisan-toolbox/front-awesome/components/MaskedInput.vue';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { expect, test } from 'vite-plus/test';
import MaskTemplatesGlobal from './MaskTemplatesGlobal.vue';

test('makes the same mask catalog available to Options API and templates', async () => {
    const app = createSSRApp(MaskTemplatesGlobal).use(createFrontAwesome());

    expect(app.config.globalProperties.$maskTemplates).toBe(useMaskTemplate());
    expect(app.config.globalProperties.$maskTemplates.Brazilian).toBe(useMaskTemplate().brazilian);
    const masker = app.runWithContext(useMasker);
    expect(app.config.globalProperties.$masker).toBe(masker);
    expect(app.config.globalProperties.$frontAwesome.masker).toBe(masker);
    expect(masker.templates).toBe(app.config.globalProperties.$maskTemplates);
    const html = await renderToString(app);
    expect(html).toMatch(/<wa-input(?=[^>]*label="CPF")(?=[^>]*value="012\.345\.678-90")[^>]*>/);
    expect(html).toMatch(/<wa-input(?=[^>]*label="Postal code")(?=[^>]*value="01\.310-100")[^>]*>/);
    expect(html).toContain('<output>01.310-100</output>');
});

test('resolves mask errors in the current SSR app and keeps standalone localization available', async () => {
    const key = 'front-awesome::mask.errors.invalidDefinition';
    const templateKey = 'front-awesome::mask.brazilian.incomplete.cep';
    const makeLocalization = (language: 'en' | 'es') =>
        createLocalization({
            version: 1,
            fallbackLocale: language,
            locales: {
                en: {
                    sourceLocale: 'en',
                    label: 'English',
                    messages: { [key]: 'Check your mask.' },
                },
                es: {
                    sourceLocale: 'es',
                    label: 'Español',
                    messages: {
                        [key]: 'Revisa la máscara.',
                        [templateKey]: 'Agrega los dígitos que faltan.',
                    },
                },
            },
        });
    const english = createSSRApp({}).use(
        createFrontAwesome({ localization: makeLocalization('en') }),
    );
    const spanish = createSSRApp({}).use(createFrontAwesome()).use(makeLocalization('es'));
    const standalone = createSSRApp({}).use(makeLocalization('es'));

    expect(() => english.config.globalProperties.$masker.format('', '[')).toThrow(
        'Check your mask.',
    );
    const mask = spanish.runWithContext(useMasker);
    expect(() => mask.format('', '[')).toThrow('Revisa la máscara.');
    expect(() => standalone.runWithContext(useMasker).format('', '[')).toThrow(
        'Revisa la máscara.',
    );
    expect(() => useMasker().format('', '[')).toThrow('The mask definition is invalid.');
    expect(() => mask.format('13', mask.templates.brazilian.cep(), { strict: true })).toThrow(
        'Agrega los dígitos que faltan.',
    );
    expect(() => mask.format('abc', '###', { strict: true })).toThrow(
        'The value does not fit the mask.',
    );

    const brokenField = createSSRApp({ render: () => h(MaskedInput, { mask: '[' }) }).use(
        makeLocalization('es'),
    );
    await expect(renderToString(brokenField)).rejects.toMatchObject({
        code: 'invalid-mask',
        message: 'Revisa la máscara.',
        cause: expect.objectContaining({
            message: expect.stringContaining('unfinished escape or optional group'),
        }),
    });
});

test('renders one labeled Web Awesome field with the initial formatted value during SSR', async () => {
    expect(MaskedInputSubpath).toBe(MaskedInput);

    const html = await renderToString(
        createSSRApp({
            render: () =>
                h(MaskedInputSubpath, {
                    mask: '#####-###',
                    modelValue: '01310100',
                    defaultValue: '04000000',
                    'onUpdate:modelValue': () => {},
                    label: 'Postal code',
                    name: 'postal_code',
                    form: 'address',
                    guide: 'always',
                }),
        }),
    );

    expect(html.match(/<wa-input\b/g)).toHaveLength(1);
    expect(html).toContain('label="Postal code"');
    expect(html).toMatch(
        /<wa-input(?=[^>]*name="postal_code")(?=[^>]*form="address")(?=[^>]*value="01310-100")[^>]*>/,
    );
});
