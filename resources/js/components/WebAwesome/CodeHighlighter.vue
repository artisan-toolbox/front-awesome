<template>
    <wa-code-highlighter ref="element" v-bind="bindings()">
        <component :is="slotContent" :nodes="slotNodes()" />
    </wa-code-highlighter>
</template>

<script setup lang="ts">
import type { CodeHighlighterProps } from '../../WebAwesome/componentProps';
import { useWebAwesome } from '../../WebAwesome/useWebAwesome';
import { codeHighlighterDefinition } from '../../WebAwesome/componentDefinitions';

interface Props extends /* @vue-ignore */ CodeHighlighterProps {}

defineOptions({ inheritAttrs: false });
const props = defineProps<Props>();
const { bindings, slotContent, slotNodes } = useWebAwesome(
    [codeHighlighterDefinition],
    'wa-code-highlighter',
    () => import('#front-awesome-webawesome/components/code-highlighter/code-highlighter.js'),
    { props },
);
</script>
