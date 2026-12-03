<template>
    <wa-number-ticker ref="element" v-bind="bindings()">
        <component :is="slotContent" :nodes="slotNodes()" />
    </wa-number-ticker>
</template>

<script setup lang="ts">
import type { NumberTickerProps } from '../../WebAwesome/componentProps';
import { useWebAwesome } from '../../WebAwesome/useWebAwesome';
import { numberTickerDefinition } from '../../WebAwesome/componentDefinitions';

interface Props extends /* @vue-ignore */ NumberTickerProps {}

defineOptions({ inheritAttrs: false });
const props = defineProps<Props>();
const { bindings, slotContent, slotNodes } = useWebAwesome(
    [numberTickerDefinition],
    'wa-number-ticker',
    () => import('#front-awesome-webawesome/components/number-ticker/number-ticker.js'),
    { props },
);
</script>
