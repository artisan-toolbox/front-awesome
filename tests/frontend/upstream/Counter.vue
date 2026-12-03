<template>
    <div>
        <template v-if="scenario === 'counter-1'">
            <!-- 53 hours -->
            <Counter
                data-upstream-index="0"
                :duration="190800000"
                label="Time until launch"
                style="font-size: var(--wa-font-size-2xl)"
            ></Counter>
        </template>
        <template v-if="scenario === 'counter-2'">
            <Counter
                data-upstream-index="0"
                date="2040-01-01T00:00:00Z"
                largest-unit="years"
                label="Time until 2040"
            ></Counter>
        </template>
        <template v-if="scenario === 'counter-3'">
            <!-- 25 minutes -->
            <Counter
                data-upstream-index="0"
                :duration="1500000"
                largest-unit="minutes"
                label="Time left in this quiz"
            ></Counter>
        </template>
        <template v-if="scenario === 'counter-4'">
            <!-- 53 hours -->
            <div class="wa-stack">
                <div class="wa-stack wa-gap-2xs">
                    <span class="wa-caption-s">Largest unit is hours</span>
                    <Counter
                        data-upstream-index="0"
                        :duration="190800000"
                        largest-unit="hours"
                        label="Time until the conference"
                    ></Counter>
                </div>
                <div class="wa-stack wa-gap-2xs">
                    <span class="wa-caption-s">Smallest unit is hours</span>
                    <Counter
                        data-upstream-index="1"
                        :duration="190800000"
                        smallest-unit="hours"
                        label="Time until the conference"
                    ></Counter>
                </div>
            </div>
        </template>
        <template v-if="scenario === 'counter-5'">
            <!-- Web Awesome 3 release date 🎉 -->
            <Counter
                data-upstream-index="0"
                direction="up"
                date="2025-12-02T00:00:00-05:00"
                label="Time since Web Awesome 3 launched"
            ></Counter>
        </template>
        <template v-if="scenario === 'counter-6'">
            <Counter
                data-upstream-index="0"
                direction="up"
                largest-unit="hours"
                label="Time on this page"
            ></Counter>
        </template>
        <template v-if="scenario === 'counter-7'">
            <!-- 29 hours -->
            <div class="wa-stack">
                <div class="wa-stack wa-gap-2xs">
                    <span class="wa-caption-s">Long</span>
                    <Counter
                        data-upstream-index="0"
                        :duration="104400000"
                        format="long"
                        label="Time until the auction closes"
                    ></Counter>
                </div>
                <div class="wa-stack wa-gap-2xs">
                    <span class="wa-caption-s">Short</span>
                    <Counter
                        data-upstream-index="1"
                        :duration="104400000"
                        format="short"
                        label="Time until the auction closes"
                    ></Counter>
                </div>
                <div class="wa-stack wa-gap-2xs">
                    <span class="wa-caption-s">Narrow</span>
                    <Counter
                        data-upstream-index="2"
                        :duration="104400000"
                        format="narrow"
                        label="Time until the auction closes"
                    ></Counter>
                </div>
            </div>
        </template>
        <template v-if="scenario === 'counter-8'">
            <!-- 95 minutes -->
            <Counter
                data-upstream-index="0"
                :duration="5700000"
                label="Time until the pizza arrives"
                largest-unit="hours"
            >
                <span slot="hours">Hrs</span>
                <span slot="minutes">Mins</span>
                <span slot="seconds">Secs</span>
            </Counter>
        </template>
        <template v-if="scenario === 'counter-9'">
            <!-- 2 hours and 15 minutes -->
            <Counter
                data-upstream-index="0"
                :duration="8100000"
                delimiter=":"
                without-labels
                largest-unit="hours"
                label="Time until the next train"
                style="font-size: var(--wa-font-size-2xl)"
            ></Counter>
        </template>
        <template v-if="scenario === 'counter-10'">
            <!-- 20 hours -->
            <Counter
                data-upstream-index="0"
                :duration="72000000"
                label="Time until the show starts"
                style="font-size: min(8vw, var(--wa-font-size-4xl))"
            ></Counter>
        </template>
        <template v-if="scenario === 'counter-11'">
            <!-- 53 hours -->
            <div class="wa-stack">
                <div class="wa-stack wa-gap-2xs">
                    <span class="wa-caption-s">English</span>
                    <Counter
                        data-upstream-index="0"
                        :duration="190800000"
                        lang="en"
                        label="Time until launch"
                    ></Counter>
                </div>
                <div class="wa-stack wa-gap-2xs">
                    <span class="wa-caption-s">German</span>
                    <Counter
                        data-upstream-index="1"
                        :duration="190800000"
                        lang="de"
                        label="Zeit bis zum Start"
                    ></Counter>
                </div>
                <div class="wa-stack wa-gap-2xs">
                    <span class="wa-caption-s">Japanese</span>
                    <Counter
                        data-upstream-index="2"
                        :duration="190800000"
                        lang="ja"
                        label="発売までの時間"
                    ></Counter>
                </div>
                <div class="wa-stack wa-gap-2xs">
                    <span class="wa-caption-s">Chinese</span>
                    <Counter
                        data-upstream-index="3"
                        :duration="190800000"
                        lang="zh-CN"
                        label="距离发布还有"
                    ></Counter>
                </div>
            </div>
        </template>
        <template v-if="scenario === 'counter-12'">
            <!-- 53 hours -->
            <Counter
                data-upstream-index="0"
                id="counter-tiles"
                :duration="190800000"
                format="short"
                label="Time until the sale ends"
            ></Counter>
        </template>
        <template v-if="scenario === 'counter-13'">
            <!-- 53 hours -->
            <Callout data-upstream-index="0" variant="brand" appearance="accent">
                <Icon data-upstream-index="1" slot="icon" name="clock"></Icon>
                <div class="wa-split">
                    <strong>Launch day is almost here</strong>
                    <Counter
                        data-upstream-index="2"
                        :duration="190800000"
                        label="Time until launch"
                    ></Counter>
                </div>
            </Callout>
        </template>
        <template v-if="scenario === 'counter-14'">
            <!-- 53 hours -->
            <p id="counter-inline">
                The sale ends in
                <Counter
                    data-upstream-index="0"
                    :duration="190800000"
                    format="narrow"
                    label="Time until the sale ends"
                ></Counter
                >, so order soon.
            </p>
        </template>
        <template v-if="scenario === 'counter-15'">
            <!-- 4 days -->
            <Card data-upstream-index="0" id="counter-sale">
                <div class="wa-stack wa-align-items-center">
                    <Badge data-upstream-index="1" variant="brand" pill>Spring Sale</Badge>
                    <div class="wa-heading-xl">40% Off Every Plan</div>
                    <p class="wa-color-text-quiet">
                        Lock in the discount for your first year. The price goes back up when the
                        clock runs out.
                    </p>
                    <Counter
                        data-upstream-index="2"
                        :duration="345600000"
                        label="Time until the sale ends"
                    ></Counter>
                    <Button data-upstream-index="3" variant="brand">Claim Your Discount</Button>
                </div>
            </Card>
        </template>
        <template v-if="scenario === 'counter-16'">
            <!-- 53 hours -->
            <Counter
                data-upstream-index="0"
                id="counter-formatter"
                :duration="190800000"
                label="Time until the next episode"
            ></Counter>
        </template>
        <template v-if="scenario === 'counter-17'">
            <!-- 25 minutes -->
            <div id="counter-pausing">
                <Counter
                    data-upstream-index="0"
                    :duration="1500000"
                    largest-unit="minutes"
                    label="Time left in this focus session"
                ></Counter>

                <Divider data-upstream-index="1"></Divider>

                <Switch data-upstream-index="2">Pause</Switch>
            </div>
        </template>
        <template v-if="scenario === 'counter-18'">
            <div id="counter-finished">
                <Counter
                    data-upstream-index="0"
                    largest-unit="seconds"
                    label="Time until the sale ends"
                >
                    <strong slot="finished">The sale has ended.</strong>
                </Counter>

                <Divider data-upstream-index="1"></Divider>

                <Button data-upstream-index="2">Run Again</Button>
            </div>
        </template>
        <template v-if="scenario === 'counter-19'">
            <div id="counter-finish">
                <div class="wa-cluster">
                    <Counter
                        data-upstream-index="0"
                        largest-unit="seconds"
                        label="Time until liftoff"
                    ></Counter>
                    <span role="status"></span>
                </div>

                <Divider data-upstream-index="1"></Divider>

                <Button data-upstream-index="2">Run Again</Button>
            </div>
        </template>
    </div>
</template>

<script setup lang="ts">
import {
    Badge,
    Button,
    Callout,
    Card,
    Counter,
    Divider,
    Icon,
    Switch,
} from '@artisan-toolbox/front-awesome/components/WebAwesome';
defineProps<{ scenario: string }>();
</script>
