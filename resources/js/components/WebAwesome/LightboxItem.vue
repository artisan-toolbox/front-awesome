<template>
    <wa-lightbox-item ref="element" v-bind="bindings()">
        <component :is="slotContent" :nodes="slotNodes()" />
    </wa-lightbox-item>
</template>

<script setup lang="ts">
import type { LightboxItemProps } from '../../WebAwesome/componentProps';
import { useWebAwesome } from '../../WebAwesome/useWebAwesome';
import { lightboxItemDefinition } from '../../WebAwesome/componentDefinitions';

interface Props extends /* @vue-ignore */ LightboxItemProps {}

defineOptions({ inheritAttrs: false });
const props = defineProps<Props>();
const { bindings, slotContent, slotNodes } = useWebAwesome(
    [lightboxItemDefinition],
    'wa-lightbox-item',
    () => import('#front-awesome-webawesome/components/lightbox-item/lightbox-item.js'),
    { props },
);
</script>
