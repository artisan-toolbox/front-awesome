<template>
    <div>
        <template v-if="scenario === 'number-ticker-1'">
            <div id="number-ticker-overview" class="wa-stack wa-align-items-start">
                <NumberTicker
                    data-upstream-index="0"
                    :value="1000000"
                    class="wa-heading-3xl"
                ></NumberTicker>

                <Divider data-upstream-index="1" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="2" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-2'">
            <div id="number-ticker-values" class="wa-stack wa-align-items-start">
                <p>Up: <NumberTicker data-upstream-index="0" :value="100"></NumberTicker></p>
                <p>
                    Down:
                    <NumberTicker
                        data-upstream-index="1"
                        :start-value="100"
                        :value="0"
                    ></NumberTicker>
                </p>

                <Divider data-upstream-index="2" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="3" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-3'">
            <div id="number-ticker-duration" class="wa-stack wa-align-items-start">
                <p>
                    4 seconds:
                    <NumberTicker
                        data-upstream-index="0"
                        :value="500"
                        :duration="4000"
                    ></NumberTicker>
                </p>
                <p>
                    1 second, after a 1 second delay:
                    <NumberTicker
                        data-upstream-index="1"
                        :value="500"
                        :duration="1000"
                        :delay="1000"
                    ></NumberTicker>
                </p>

                <Divider data-upstream-index="2" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="3" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-4'">
            <div id="number-ticker-easing" class="wa-stack wa-align-items-start">
                <div class="number-ticker-easing-grid">
                    <code>default</code>
                    <NumberTicker
                        data-upstream-index="0"
                        :value="1000"
                        :duration="3000"
                    ></NumberTicker>
                    <code>linear</code>
                    <NumberTicker
                        data-upstream-index="1"
                        :value="1000"
                        :duration="3000"
                        easing="linear"
                    ></NumberTicker>
                    <code>ease-in-out</code>
                    <NumberTicker
                        data-upstream-index="2"
                        :value="1000"
                        :duration="3000"
                        easing="ease-in-out"
                    ></NumberTicker>
                    <code>steps(10)</code>
                    <NumberTicker
                        data-upstream-index="3"
                        :value="1000"
                        :duration="3000"
                        easing="steps(10)"
                    ></NumberTicker>
                </div>

                <Divider data-upstream-index="4" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="5" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-5'">
            <div id="number-ticker-decimals" class="wa-stack wa-align-items-start">
                <p>Default: <NumberTicker data-upstream-index="0" :value="99.5"></NumberTicker></p>
                <p>
                    Always two places:
                    <NumberTicker
                        data-upstream-index="1"
                        :value="99.5"
                        :maximum-fraction-digits="2"
                    ></NumberTicker>
                </p>

                <Divider data-upstream-index="2" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="3" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-6'">
            <div id="number-ticker-type" class="wa-stack wa-align-items-start">
                <p>
                    Raised:
                    <NumberTicker
                        data-upstream-index="0"
                        type="currency"
                        currency="EUR"
                        :value="18452.75"
                    ></NumberTicker>
                </p>
                <p>
                    Funded:
                    <NumberTicker
                        data-upstream-index="1"
                        type="percent"
                        :value="0.87"
                    ></NumberTicker>
                </p>

                <Divider data-upstream-index="2" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="3" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-7'">
            <div id="number-ticker-lang" class="wa-stack wa-align-items-start">
                <p>
                    English (US):
                    <NumberTicker
                        data-upstream-index="0"
                        :value="1234567.89"
                        lang="en-US"
                    ></NumberTicker>
                </p>
                <p>
                    German:
                    <NumberTicker
                        data-upstream-index="1"
                        :value="1234567.89"
                        lang="de"
                    ></NumberTicker>
                </p>
                <p>
                    English (India):
                    <NumberTicker
                        data-upstream-index="2"
                        :value="1234567.89"
                        lang="en-IN"
                    ></NumberTicker>
                </p>
                <p>
                    Arabic (Egypt):
                    <NumberTicker
                        data-upstream-index="3"
                        :value="1234567.89"
                        lang="ar-EG"
                    ></NumberTicker>
                </p>

                <Divider data-upstream-index="4" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="5" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-8'">
            <div class="wa-stack">
                <Details data-upstream-index="0" summary="Default">
                    <NumberTicker
                        data-upstream-index="1"
                        :value="4096"
                        class="wa-heading-2xl"
                    ></NumberTicker>
                </Details>
                <Details data-upstream-index="2" summary="Eager">
                    <NumberTicker
                        data-upstream-index="3"
                        :value="4096"
                        class="wa-heading-2xl"
                        eager
                    ></NumberTicker>
                </Details>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-9'">
            <div id="number-ticker-customizing" class="wa-stack wa-align-items-start">
                <div class="wa-cluster wa-gap-2xl">
                    <div class="wa-stack wa-gap-2xs">
                        <span class="wa-caption-m">Divs Centered</span>
                        <NumberTicker
                            data-upstream-index="0"
                            :value="48210"
                            class="number-ticker-stat brand"
                        ></NumberTicker>
                    </div>
                    <div class="wa-stack wa-gap-2xs">
                        <span class="wa-caption-m">Bugs Squashed</span>
                        <NumberTicker
                            data-upstream-index="1"
                            :value="1337"
                            class="number-ticker-stat success"
                        ></NumberTicker>
                    </div>
                    <div class="wa-stack wa-gap-2xs">
                        <span class="wa-caption-m">Days Since a Friday Deploy</span>
                        <NumberTicker
                            data-upstream-index="2"
                            :start-value="128"
                            :value="0"
                            class="number-ticker-stat danger"
                        ></NumberTicker>
                    </div>
                </div>

                <Divider data-upstream-index="3" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="4" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-10'">
            <div id="number-ticker-inline" class="wa-stack wa-align-items-start">
                <p>
                    Web Awesome runs on coffee. Cups brewed so far:
                    <NumberTicker
                        data-upstream-index="0"
                        :value="1204"
                        style="font-weight: var(--wa-font-weight-bold)"
                    ></NumberTicker>
                </p>

                <Divider data-upstream-index="1" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="2" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-11'">
            <div id="number-ticker-formatter" class="wa-stack wa-align-items-start">
                <p>
                    <NumberTicker
                        data-upstream-index="0"
                        :value="2500000"
                        class="wa-heading-2xl"
                    ></NumberTicker>
                    downloads
                </p>

                <Divider data-upstream-index="1" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="2" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-12'">
            <div id="number-ticker-update" class="wa-stack wa-align-items-start">
                <p>
                    Score:
                    <NumberTicker
                        data-upstream-index="0"
                        :value="100"
                        :duration="1000"
                        class="wa-heading-2xl"
                    ></NumberTicker>
                </p>

                <Divider data-upstream-index="1" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="2" appearance="filled">Add 50 Points</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-13'">
            <div id="number-ticker-finish" class="wa-stack wa-align-items-start">
                <div class="wa-cluster wa-align-items-center">
                    <NumberTicker
                        data-upstream-index="0"
                        type="currency"
                        :value="50000"
                        :maximum-fraction-digits="0"
                        :duration="3000"
                        class="wa-heading-2xl"
                    ></NumberTicker>
                    <Badge data-upstream-index="1" variant="success" hidden>Goal Reached</Badge>
                </div>

                <Divider data-upstream-index="2" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="3" appearance="filled">Restart</Button>
            </div>
        </template>
        <template v-if="scenario === 'number-ticker-14'">
            <div id="number-ticker-stat-card" class="wa-stack wa-align-items-start">
                <Card data-upstream-index="0" style="width: 100%; max-width: 22rem">
                    <div class="wa-stack wa-gap-s">
                        <div class="wa-split">
                            <span class="wa-caption-m">Monthly Revenue</span>
                            <Badge
                                data-upstream-index="1"
                                variant="success"
                                appearance="filled"
                                pill
                                >+12.4%</Badge
                            >
                        </div>
                        <NumberTicker
                            data-upstream-index="2"
                            type="currency"
                            :value="84250"
                            :maximum-fraction-digits="0"
                            class="wa-heading-2xl"
                        ></NumberTicker>
                        <wa-sparkline
                            trend="positive"
                            appearance="gradient"
                            curve="natural"
                            data="52 55 54 60 58 64 63 70 68 72 75 84"
                            label="Monthly revenue rising over the last 12 months"
                            style="width: 100%; height: 3rem"
                        ></wa-sparkline>
                        <span class="wa-caption-s">Up from $74,950 last month</span>
                    </div>
                </Card>

                <Divider data-upstream-index="3" class="wa-align-self-stretch"></Divider>

                <Button data-upstream-index="4" appearance="filled">Restart</Button>
            </div>
        </template>
    </div>
</template>

<script setup lang="ts">
import {
    Badge,
    Button,
    Card,
    Details,
    Divider,
    NumberTicker,
} from '@artisan-toolbox/front-awesome/components/WebAwesome';
defineProps<{ scenario: string }>();
</script>
