<template>
    <wa-lightbox ref="element" v-bind="bindings()">
        <component :is="slotContent" :nodes="slotNodes()" />
    </wa-lightbox>
</template>

<script setup lang="ts">
import type { LightboxProps } from '../../WebAwesome/componentProps';
import { useWebAwesome } from '../../WebAwesome/useWebAwesome';
import { lightboxDefinition } from '../../WebAwesome/componentDefinitions';
import type WaLightbox from '@awesome.me/webawesome/dist/components/lightbox/lightbox.js';
import { useWebAwesomeModel } from '../../WebAwesome/useWebAwesomeModel';
import { modelDomains } from '../../WebAwesome/modelDomains';

interface Props extends /* @vue-ignore */ LightboxProps {
    open?: WaLightbox['open'];
    index?: WaLightbox['index'];
}

defineOptions({ inheritAttrs: false });
const props = defineProps<Props>();
const emit = defineEmits<{
    'update:open': [value: WaLightbox['open']];
    'update:index': [value: WaLightbox['index']];
}>();
const { bindings, slotContent, slotNodes } = useWebAwesome(
    [lightboxDefinition],
    'wa-lightbox',
    () => import('#front-awesome-webawesome/components/lightbox/lightbox.js'),
    {
        props,
        models: [
            useWebAwesomeModel<WaLightbox['open'], WaLightbox['open']>(props, {
                name: 'open',
                property: 'open',
                events: ['wa-after-show', 'wa-after-hide'],
                form: false,
                componentName: 'Lightbox',
                acceptsWrite: modelDomains.boolean,
                acceptsRead: modelDomains.boolean,
                emitValue: (value) => emit('update:open', value),
            }),
            useWebAwesomeModel<WaLightbox['index'], WaLightbox['index']>(props, {
                name: 'index',
                property: 'index',
                events: ['wa-item-change'],
                reader: { kind: 'detail', key: 'index' },
                form: false,
                componentName: 'Lightbox',
                acceptsWrite: modelDomains.number,
                acceptsRead: modelDomains.number,
                emitValue: (value) => emit('update:index', value),
            }),
        ],
    },
);
</script>
