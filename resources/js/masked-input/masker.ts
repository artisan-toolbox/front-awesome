import { hasInjectionContext, inject, type InjectionKey } from 'vue';
import { localizationKey } from '../localization/context';
import type { LocalizationService } from '../localization/types';
import { maskError, withMaskErrors } from './errors';
import { asMaskTemplate, formatMask, resolveMaskOptions } from './mask';
import type { MaskDefinition, MaskSource, MaskState } from './mask';
import { useMaskTemplate } from './templates';

export interface MaskerOptions {
    source?: MaskSource;
    strict?: boolean;
}

export type MaskResult = Pick<MaskState, 'raw' | 'formatted' | 'complete'>;

export interface Masker {
    readonly templates: ReturnType<typeof useMaskTemplate>;
    format(value: string, mask: MaskDefinition, options?: MaskerOptions): string;
    apply(value: string, mask: MaskDefinition, options?: MaskerOptions): MaskResult;
}

export const maskerKey: InjectionKey<Masker> = Symbol('Front Awesome masker');

export function createMasker(getLocalization: () => LocalizationService | undefined): Masker {
    function apply(
        value: string,
        mask: MaskDefinition,
        { source, strict }: MaskerOptions = {},
    ): MaskResult {
        const template = asMaskTemplate(mask);
        const { raw, formatted, complete, match } = withMaskErrors(
            () => formatMask(value, resolveMaskOptions(template), source),
            getLocalization,
        );
        if (strict && match.discarded) throw maskError('value-mismatch', getLocalization());
        if (strict && !complete)
            throw maskError('incomplete', getLocalization(), template.incompleteMessage);
        return { raw, formatted, complete };
    }

    return Object.freeze<Masker>({
        templates: useMaskTemplate(),
        apply,
        format(value, mask, options) {
            return apply(value, mask, options).formatted;
        },
    });
}

const standaloneMasker = createMasker(() => undefined);

export function useMasker(): Masker {
    if (!hasInjectionContext()) return standaloneMasker;
    const masker = inject(maskerKey, undefined);
    if (masker) return masker;
    const localization = inject(localizationKey, undefined);
    return localization ? createMasker(() => localization) : standaloneMasker;
}
