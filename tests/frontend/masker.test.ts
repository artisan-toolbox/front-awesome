import { MaskError, useMasker, useMaskTemplate } from '@artisan-toolbox/front-awesome';
import type { MaskTemplate } from '@artisan-toolbox/front-awesome';
import { expect, test } from 'vite-plus/test';

const masker = useMasker();

test('formats values with the existing template catalog', () => {
    const { brazilian, ipv4 } = masker.templates;
    expect(masker.templates).toBe(useMaskTemplate());
    expect(masker.format('01310100', brazilian.cep())).toBe('01.310-100');
    expect(
        masker.apply('01.310-100', brazilian.cep(), { source: 'formatted', strict: true }),
    ).toEqual({ raw: '01310100', formatted: '01.310-100', complete: true });
    expect(masker.format('11987654321', brazilian.regionalPhone(), { strict: true })).toBe(
        '(11) 98765-4321',
    );
    expect(() => masker.format('256.0.0.1', ipv4(), { strict: true })).toThrow(
        expect.objectContaining({ code: 'incomplete' }),
    );
});

test('projects partial and noisy input by default and checks exact consumption in strict mode', () => {
    const options = { strict: true };
    expect(masker.apply('12x3', '###')).toEqual({ raw: '123', formatted: '123', complete: true });
    expect(masker.apply('12', '###')).toEqual({ raw: '12', formatted: '12', complete: false });
    expect(masker.format('123', '###', options)).toBe('123');
    for (const value of ['12x3', '1234', '1𐐀23', 'x']) {
        expect(() => masker.format(value, '###', options)).toThrow(
            expect.objectContaining({ code: 'value-mismatch' }),
        );
    }
    for (const value of ['', '12']) {
        expect(() => masker.apply(value, '###', options)).toThrow(
            expect.objectContaining({ code: 'incomplete' }),
        );
    }
    expect(() => masker.apply('1', ['##', '#'], options)).toThrow(
        expect.objectContaining({ code: 'incomplete' }),
    );
    expect(masker.format('1', ['#', '##'], options)).toBe('1');
});

test('uses the source mode for numeric literals and allows recognized affixes and optional groups', () => {
    const options = { source: 'formatted', strict: true } as const;
    expect(masker.apply('3124', '#12#', options)).toEqual({
        raw: '34',
        formatted: '3124',
        complete: true,
    });
    expect(masker.format('31', '#12#', { strict: true })).toBe('3121');
    expect(masker.format('01.23', ['##-##', '##.##'], options)).toBe('01.23');
    expect(() => masker.format('1-234', '##-##', options)).toThrow(
        expect.objectContaining({ code: 'value-mismatch' }),
    );
    expect(masker.apply('1234', '##-##', options).formatted).toBe('12-34');
    const price = { mask: '##[.##]', prefix: '$', suffix: ' USD' };
    expect(masker.format('$12.34 USD', price, options)).toBe('$12.34 USD');
    expect(masker.format('12', price, { strict: true })).toBe('$12 USD');
});

test('binds template methods and preserves normalized Unicode characters', () => {
    const template = {
        tokens: { X: { accept: /\p{Lu}/u, transform: (value) => value.toUpperCase() } },
        prefix: '«',
        mask(proposed, previous) {
            expect(previous).toEqual({ raw: '', formatted: '', selection: [0, 0] });
            expect(this.prefix).toBe('«');
            return Array.from(proposed).length > 1 ? 'X-X' : 'X';
        },
        isComplete(_raw, formatted) {
            return formatted.startsWith(this.prefix ?? '');
        },
    } satisfies MaskTemplate;

    expect(masker.apply('𐐨é', template, { strict: true })).toEqual({
        raw: '𐐀É',
        formatted: '«𐐀-É',
        complete: true,
    });
});

test('exposes stable error codes and preserves callback errors', () => {
    for (const mask of ['[##', [], { parts: [] }]) {
        expect(() => masker.format('', mask)).toThrow(MaskError);
        expect(() => masker.format('', mask)).toThrow(
            expect.objectContaining({
                code: 'invalid-mask',
                message: 'The mask definition is invalid.',
            }),
        );
    }
    expect(() =>
        masker.format(
            '12',
            { mask: '###', incompleteMessage: 'Add a third digit.' },
            { strict: true },
        ),
    ).toThrow(expect.objectContaining({ code: 'incomplete', message: 'Add a third digit.' }));
    const failure = new TypeError('Error thrown by a caller');
    expect(() =>
        masker.format('', () => {
            throw failure;
        }),
    ).toThrow(failure);
    expect(() =>
        masker.format('1', {
            mask: '#',
            isComplete: () => {
                throw failure;
            },
        }),
    ).toThrow(failure);
    expect(() =>
        masker.format('1', {
            mask: 'X',
            tokens: {
                X: {
                    accept: /./,
                    transform: () => {
                        throw failure;
                    },
                },
            },
        }),
    ).toThrow(failure);
});

test('classifies malformed JavaScript definitions as invalid masks', () => {
    const nonCallableCompletion: MaskTemplate = { mask: '#' };
    Reflect.set(nonCallableCompletion, 'isComplete', true);
    const malformedToken: MaskTemplate = { mask: 'X', tokens: {} };
    Reflect.set(malformedToken.tokens ?? {}, 'X', { source: '[', flags: '' });
    for (const definition of [nonCallableCompletion, malformedToken]) {
        expect(() => masker.apply('1', definition)).toThrow(
            expect.objectContaining({
                code: 'invalid-mask',
                message: 'The mask definition is invalid.',
            }),
        );
    }
});

test('checks strictly for discarded input within the same bounded projection', () => {
    let calls = 0;
    const digit = {
        accept: /\d/,
        transform(value: string) {
            calls++;
            return value;
        },
    };
    const cells = 16;
    const mask = {
        parts: [...Array.from({ length: cells - 1 }, () => ({ optional: [digit] })), digit],
    };
    const value = '12345678' + 'x'.repeat(5_000) + '9';
    expect(masker.format(value, mask)).toBe('123456789');
    const permissiveCalls = calls;
    expect(permissiveCalls).toBeGreaterThan(5_000);
    expect(permissiveCalls).toBeLessThanOrEqual(cells * value.length);
    calls = 0;
    expect(() => masker.format(value, mask, { strict: true })).toThrow(
        expect.objectContaining({ code: 'value-mismatch' }),
    );
    expect(calls).toBe(permissiveCalls);
});
