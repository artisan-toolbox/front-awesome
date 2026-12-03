<template>
    <div>
        <template v-if="scenario === 'lightbox-1'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-overview"
                label="Landscape photos"
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    caption="Sunlight breaking over the mountains. Photo by Adam Kool on Unsplash."
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    caption="A river winding through an evergreen forest. Photo by Luca Bravo on Unsplash."
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    caption="Sunset over a lavender field. Photo by Leonard Cotte on Unsplash."
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="4"
                    src="https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=1600&h=1067&fit=crop&q=80"
                    caption="Evening light across a field of grass. Photo by Sapan Patel on Unsplash."
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=480&h=320&fit=crop&q=60"
                        alt="A field of grass with the sun setting in the background"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-2'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-caption"
                label="Landscape photos"
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                    caption="Sunlight breaking over the mountains. Photo by Adam Kool on Unsplash."
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                    caption="A river winding through an evergreen forest. Photo by Luca Bravo on Unsplash."
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                    caption="Sunset over a lavender field. Photo by Leonard Cotte on Unsplash."
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-3'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-thumbnails"
                label="Landscape photos"
                with-thumbnails
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="4"
                    src="https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=480&h=320&fit=crop&q=60"
                        alt="A field of grass with the sun setting in the background"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="5"
                    src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=480&h=320&fit=crop&q=60"
                        alt="A scenic view of a mountain with clouds rolling in"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-4'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-loop"
                label="Landscape photos"
                loop
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-5'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-controls"
                label="Landscape photos"
                without-counter
                without-zoom
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-6'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-dimensions"
                label="Landscape photos"
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=1067&h=1600&fit=crop&q=80"
                    caption="Evening light across a field of grass. Photo by Sapan Patel on Unsplash."
                    :width="1067"
                    :height="1600"
                >
                    <img
                        src="https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=320&h=480&fit=crop&q=60"
                        alt="A field of grass with the sun setting in the background"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&h=900&fit=crop&q=80"
                    caption="Clouds rolling in over the mountains. Photo by V2osk on Unsplash."
                    :width="1600"
                    :height="900"
                >
                    <img
                        src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=480&h=270&fit=crop&q=60"
                        alt="A scenic view of a mountain with clouds rolling in"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    caption="Sunset over a lavender field. Photo by Leonard Cotte on Unsplash."
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-7'">
            <LightboxItem
                data-upstream-index="0"
                src="photo-1600.jpg"
                srcset="photo-1600.jpg 1600w, photo-3200.jpg 3200w"
                :width="3200"
                :height="2134"
            >
                <img :src="'photo-thumbnail.jpg'" alt="..." />
            </LightboxItem>
        </template>
        <template v-if="scenario === 'lightbox-8'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-video"
                label="Photos and videos"
            >
                <LightboxItem
                    data-upstream-index="1"
                    type="video"
                    src="https://uploads.webawesome.com/dog-with-glasses.mp4"
                    caption="A dog wearing glasses"
                    :width="3840"
                    :height="2160"
                >
                    <img :src="'/assets/images/dog-with-glasses.jpg'" alt="A dog wearing glasses" />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-9'">
            <Lightbox data-upstream-index="0" class="wa-grid lightbox-content" label="Photos">
                <LightboxItem
                    data-upstream-index="1"
                    :width="1200"
                    :height="800"
                    caption="Drag the divider to compare"
                >
                    <img
                        src="https://images.unsplash.com/photo-1517331156700-3c241d2b4d83?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=480&h=320&q=60"
                        alt="Kittens in a basket looking around"
                    />
                    <component :is="'template'" :innerHTML="templateAt(0)"></component>
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-10'">
            <LightboxItem data-upstream-index="0" type="video" :width="1920" :height="1080">
                <img :src="'poster.jpg'" alt="..." />
                <component :is="'template'" :innerHTML="templateAt(1)"></component>
            </LightboxItem>
        </template>
        <template v-if="scenario === 'lightbox-11'">
            <Lightbox data-upstream-index="0" class="lightbox-single" label="Lavender field photo">
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=3600&h=2400&fit=crop&q=80"
                    caption="Sunset over a lavender field. Photo by Leonard Cotte on Unsplash."
                    :width="3600"
                    :height="2400"
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-12'">
            <Lightbox
                data-upstream-index="0"
                class="lightbox-article"
                label="Photos from the valley"
            >
                <article>
                    <p>
                        We set out early, while the valley floor was still in shadow and the cliffs
                        were only starting to catch the light.
                    </p>

                    <figure>
                        <LightboxItem
                            data-upstream-index="1"
                            src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                            :width="1600"
                            :height="1067"
                            caption="First light on the cliffs"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                                alt="The sun shines on the mountains and trees"
                            />
                        </LightboxItem>
                        <figcaption>First light on the cliffs</figcaption>
                    </figure>

                    <p>
                        By midday the trail had dropped down to the river, where the water was clear
                        enough to count the stones on the bottom. The
                        <a href="https://unsplash.com/">photos</a> don't do it justice.
                    </p>

                    <figure>
                        <LightboxItem
                            data-upstream-index="2"
                            src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                            :width="1600"
                            :height="1067"
                            caption="The river below the trail"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                                alt="A river winding through an evergreen forest"
                            />
                        </LightboxItem>
                        <figcaption>The river below the trail</figcaption>
                    </figure>
                </article>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-13'">
            <Lightbox
                data-upstream-index="0"
                id="lightbox-hidden"
                class="lightbox-hidden"
                label="Landscape photos"
                with-thumbnails
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    thumbnail="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                    alt="A river winding through an evergreen forest"
                    :width="1600"
                    :height="1067"
                ></LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    thumbnail="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                    alt="The sun is setting over a lavender field"
                    :width="1600"
                    :height="1067"
                ></LightboxItem>
                <LightboxItem
                    data-upstream-index="4"
                    src="https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=1600&h=1067&fit=crop&q=80"
                    thumbnail="https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=480&h=320&fit=crop&q=60"
                    alt="A field of grass with the sun setting in the background"
                    :width="1600"
                    :height="1067"
                ></LightboxItem>
                <LightboxItem
                    data-upstream-index="5"
                    src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&h=1067&fit=crop&q=80"
                    thumbnail="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=480&h=320&fit=crop&q=60"
                    alt="A scenic view of a mountain with clouds rolling in"
                    :width="1600"
                    :height="1067"
                ></LightboxItem>

                <Button
                    data-upstream-index="6"
                    size="small"
                    class="view-all"
                    data-lightbox="open lightbox-hidden"
                >
                    <Icon data-upstream-index="7" slot="start" name="images"></Icon>
                    View all 5 photos
                </Button>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-14'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-styled"
                label="Landscape photos"
                with-thumbnails
                loop
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                    caption="First light in the valley"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                    caption="Where the river slows down"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                    caption="Lavender at golden hour"
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="4"
                    src="https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                    caption="The last of the evening sun"
                >
                    <img
                        src="https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=480&h=320&fit=crop&q=60"
                        alt="A field of grass with the sun setting in the background"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-15'">
            <Lightbox
                data-upstream-index="0"
                id="lightbox-declarative"
                class="wa-grid lightbox-declarative"
                label="Landscape photos"
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    id="lightbox-declarative-lavender"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>

                <Button data-upstream-index="4" slot="actions" data-lightbox="close">Done</Button>
            </Lightbox>

            <div class="wa-cluster">
                <Button data-upstream-index="5" data-lightbox="open lightbox-declarative"
                    >View all photos</Button
                >
                <Button
                    data-upstream-index="6"
                    data-lightbox="open lightbox-declarative lightbox-declarative-lavender"
                    >View the lavender field</Button
                >
            </div>
        </template>
        <template v-if="scenario === 'lightbox-16'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-programmatic"
                label="Landscape photos"
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>
            </Lightbox>

            <div class="wa-cluster">
                <Button data-upstream-index="4" class="lightbox-programmatic-open"
                    >Open the last photo</Button
                >
                <span class="lightbox-programmatic-status"></span>
            </div>
        </template>
        <template v-if="scenario === 'lightbox-17'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-actions"
                label="Landscape photos"
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="3"
                    src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=480&h=320&fit=crop&q=60"
                        alt="The sun is setting over a lavender field"
                    />
                </LightboxItem>

                <Button data-upstream-index="4" slot="actions" class="open-original">
                    <Icon
                        data-upstream-index="5"
                        name="arrow-up-right-from-square"
                        label="Open original"
                    ></Icon>
                </Button>
            </Lightbox>
        </template>
        <template v-if="scenario === 'lightbox-18'">
            <Lightbox
                data-upstream-index="0"
                class="wa-grid lightbox-prevent"
                label="Landscape photos"
            >
                <LightboxItem
                    data-upstream-index="1"
                    src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=480&h=320&fit=crop&q=60"
                        alt="The sun shines on the mountains and trees"
                    />
                </LightboxItem>
                <LightboxItem
                    data-upstream-index="2"
                    src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&h=1067&fit=crop&q=80"
                    :width="1600"
                    :height="1067"
                >
                    <img
                        src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=480&h=320&fit=crop&q=60"
                        alt="A river winding through an evergreen forest"
                    />
                </LightboxItem>
            </Lightbox>
        </template>
    </div>
</template>

<script setup lang="ts">
import {
    Button,
    Icon,
    Lightbox,
    LightboxItem,
} from '@artisan-toolbox/front-awesome/components/WebAwesome';
defineProps<{ scenario: string }>();
const templateContents = [
    '\n      <wa-comparison>\n        <img\n          slot="before"\n          src="https://images.unsplash.com/photo-1517331156700-3c241d2b4d83?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1200&h=800&q=80&sat=-100&bri=-5"\n          alt="Grayscale version of kittens in a basket looking around"\n        />\n        <img\n          slot="after"\n          src="https://images.unsplash.com/photo-1517331156700-3c241d2b4d83?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1200&h=800&q=80"\n          alt="Color version of kittens in a basket looking around"\n        />\n      </wa-comparison>\n    ',
    '\n    <wa-video poster="poster.jpg">\n      <source src="video.mp4" type="video/mp4" />\n    </wa-video>\n  ',
];
function templateAt(index: number) {
    return templateContents[index];
}
</script>
