import type { LocalizationService } from '../localization/types';
import { InvalidMaskDefinition, type MaskTemplate } from './mask';
import fallback from './messages.generated.json';

type Translator = Pick<LocalizationService, 't'>;

const keys = {
    'invalid-mask': 'invalidDefinition',
    'value-mismatch': 'valueMismatch',
    incomplete: 'incompleteValue',
} satisfies Record<string, keyof typeof fallback>;

export type MaskErrorCode = keyof typeof keys;

export class MaskError extends TypeError {
    readonly name = 'MaskError';

    constructor(
        readonly code: MaskErrorCode,
        message: string,
        options?: ErrorOptions,
    ) {
        super(message, options);
    }
}

export function resolveMaskMessage(
    message: MaskTemplate['incompleteMessage'],
    localization?: Translator,
): string {
    if (typeof message === 'string') return message;
    if (!message || !localization) return '';
    const translated = localization.t(message.key);
    return translated === message.key ? '' : translated;
}

export function maskError(
    code: MaskErrorCode,
    localization?: Translator,
    message?: MaskTemplate['incompleteMessage'],
    options?: ErrorOptions,
): MaskError {
    const key = keys[code];
    const translated =
        resolveMaskMessage(message, localization) ||
        resolveMaskMessage({ key: `front-awesome::mask.errors.${key}` }, localization) ||
        fallback[key];
    return new MaskError(code, translated, options);
}

export function withMaskErrors<T>(
    operation: () => T,
    getLocalization: () => Translator | undefined,
): T {
    try {
        return operation();
    } catch (error) {
        if (!(error instanceof InvalidMaskDefinition)) throw error;
        throw maskError('invalid-mask', getLocalization(), undefined, { cause: error });
    }
}
