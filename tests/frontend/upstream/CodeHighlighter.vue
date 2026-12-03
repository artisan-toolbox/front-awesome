<template>
    <div>
        <template v-if="scenario === 'code-highlighter-1'">
            <CodeHighlighter data-upstream-index="0" language="html">{{
                codeSlotTexts[0]
            }}</CodeHighlighter>
        </template>
        <template v-if="scenario === 'code-highlighter-2'">
            <CodeHighlighter data-upstream-index="0" language="rust">{{
                codeSlotTexts[1]
            }}</CodeHighlighter>
        </template>
        <template v-if="scenario === 'code-highlighter-3'">
            <CodeHighlighter data-upstream-index="0" language="ts">{{
                codeSlotTexts[2]
            }}</CodeHighlighter>
        </template>
        <template v-if="scenario === 'code-highlighter-4'">
            <CodeHighlighter data-upstream-index="0" language="html">
                <component
                    :is="'script'"
                    type="text/plain"
                    :textContent.prop="markdownContents[0]"
                ></component>
            </CodeHighlighter>
        </template>
        <template v-if="scenario === 'code-highlighter-5'">
            <CodeHighlighter data-upstream-index="0" language="yaml" without-dedent>{{
                codeSlotTexts[3]
            }}</CodeHighlighter>
        </template>
        <template v-if="scenario === 'code-highlighter-6'">
            <CodeHighlighter data-upstream-index="0" language="js" wrap>{{
                codeSlotTexts[4]
            }}</CodeHighlighter>
        </template>
        <template v-if="scenario === 'code-highlighter-7'">
            <CodeHighlighter data-upstream-index="0" language="bash" label="Install command">{{
                codeSlotTexts[5]
            }}</CodeHighlighter>
        </template>
        <template v-if="scenario === 'code-highlighter-8'">
            <CodeHighlighter data-upstream-index="0" language="css" without-copy>{{
                codeSlotTexts[6]
            }}</CodeHighlighter>
        </template>
        <template v-if="scenario === 'code-highlighter-9'">
            <CodeHighlighter
                data-upstream-index="0"
                language="js"
                class="code-highlighter-colors"
                >{{ codeSlotTexts[7] }}</CodeHighlighter
            >
        </template>
        <template v-if="scenario === 'code-highlighter-10'">
            <CodeHighlighter data-upstream-index="0" language="css" class="wa-dark">{{
                codeSlotTexts[8]
            }}</CodeHighlighter>
        </template>
        <template v-if="scenario === 'code-highlighter-11'">
            <CodeHighlighter
                data-upstream-index="0"
                language="html"
                class="code-highlighter-container"
                >{{ codeSlotTexts[9] }}</CodeHighlighter
            >
        </template>
        <template v-if="scenario === 'code-highlighter-12'">
            <html data-syntax-theme="dracula">
                <head>
                    <link
                        rel="stylesheet"
                        href="https://cdn.jsdelivr.net/npm/microlighter@2/dist/themes/dracula.css"
                    />
                </head>
                <body>
                    <CodeHighlighter data-upstream-index="0" language="js">{{
                        codeSlotTexts[10]
                    }}</CodeHighlighter>
                </body>
            </html>
        </template>
        <template v-if="scenario === 'code-highlighter-13'">
            <div id="code-highlighter__microlighter">
                <CodeHighlighter data-upstream-index="0" language="js">{{
                    codeSlotTexts[11]
                }}</CodeHighlighter>

                <Divider data-upstream-index="1"></Divider>

                <Select
                    data-upstream-index="2"
                    label="Theme"
                    value="dracula"
                    style="width: 12rem"
                    :options="optionsAt(0)"
                    option-value="value"
                    option-label="label"
                >
                </Select>
            </div>
        </template>
        <template v-if="scenario === 'code-highlighter-14'">
            <div id="code-highlighter__programmatic">
                <CodeHighlighter data-upstream-index="0" language="css"></CodeHighlighter>
                <Divider data-upstream-index="1"></Divider>
                <Textarea data-upstream-index="2" label="CSS" :rows="4"></Textarea>
            </div>
        </template>
        <template v-if="scenario === 'code-highlighter-15'">
            <CodeHighlighter data-upstream-index="0" language="haiku">{{
                codeSlotTexts[12]
            }}</CodeHighlighter>
        </template>
    </div>
</template>

<script setup lang="ts">
import {
    CodeHighlighter,
    Divider,
    Select,
    Textarea,
} from '@artisan-toolbox/front-awesome/components/WebAwesome';
defineProps<{ scenario: string }>();
const markdownContents = ['\n    <p class="menu">Fish &amp; chips</p>\n  '];
const codeSlotTexts = [
    '\n  <wa-button variant="brand">\n    <wa-icon slot="start" name="rocket"></wa-icon>\n    Launch\n  </wa-button>\n',
    '\n  fn main() {\n      let crabs = ["Ferris", "Sebastian", "Mr. Krabs"];\n\n      for crab in crabs.iter() {\n          println!("Hello, {crab}!");\n      }\n  }\n',
    '\n  function firstOrDefault<T>(items: T[], fallback: T): T {\n    return items.length > 0 && items[0] !== undefined ? items[0] : fallback;\n  }\n',
    '\n    # This block keeps its four-space indent\n    name: Web Awesome\n    version: 3',
    "\n  const message = 'This line is long enough to wrap onto the next line instead of making the code block scroll horizontally.';\n",
    '\n  npm install @awesome.me/webawesome\n',
    '\n  .catfish {\n    border-radius: 50%;\n  }\n',
    "\n  // Count the fish in the sea\n  const fish = ['catfish', 'swordfish', 'pufferfish'];\n  console.log(`There are ${fish.length} kinds of fish`);\n",
    '\n  .moonwalk {\n    animation: slide-back 2s ease-in-out infinite;\n  }\n',
    '\n  <wa-badge variant="success">Shipped</wa-badge>\n',
    "\n      const fish = ['catfish', 'swordfish', 'pufferfish'];\n    ",
    "\n    // Count the fish in the sea\n    const fish = ['catfish', 'swordfish', 'pufferfish'];\n    console.log(`There are ${fish.length} kinds of fish`);\n  ",
    '\n  # An old silent pond\n  frog jumps into the pond 1 time\n  # Splash! Silence again\n',
];
const optionSets = [
    [
        { value: 'none', label: 'None' },
        { value: 'cobalt2', label: 'Cobalt2' },
        { value: 'dracula', label: 'Dracula' },
        { value: 'github', label: 'GitHub' },
        { value: 'gruvbox', label: 'Gruvbox' },
        { value: 'min', label: 'Min' },
        { value: 'monokai', label: 'Monokai' },
        { value: 'night-owl', label: 'Night Owl' },
        { value: 'solarized-light', label: 'Solarized Light' },
        { value: 'tokyo-night', label: 'Tokyo Night' },
        { value: 'vesper', label: 'Vesper' },
        { value: 'vscode-plus', label: 'VS Code Plus' },
    ],
];
function optionsAt(index: number) {
    return optionSets[index];
}
</script>
