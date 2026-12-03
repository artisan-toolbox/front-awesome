<template>
    <wa-counter ref="element" v-bind="bindings()">
        <component :is="slotContent" :nodes="slotNodes()" />
    </wa-counter>
</template>

<script setup lang="ts">
import type { CounterProps } from '../../WebAwesome/componentProps';
import { useWebAwesome } from '../../WebAwesome/useWebAwesome';
import { counterDefinition } from '../../WebAwesome/componentDefinitions';

interface Props extends /* @vue-ignore */ CounterProps {}

defineOptions({ inheritAttrs: false });
const props = defineProps<Props>();
const { bindings, slotContent, slotNodes } = useWebAwesome(
    [counterDefinition],
    'wa-counter',
    () => import('#front-awesome-webawesome/components/counter/counter.js'),
    { props },
);
</script>
