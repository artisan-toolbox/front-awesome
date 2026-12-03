import { expect, onTestFinished, test, vi } from 'vite-plus/test';
import { page, userEvent } from 'vitest/browser';
import { createApp, h, ref } from 'vue';
import type { VNode } from 'vue';
import { movePointerOutsideExamples } from './fixtures/movePointerOutsideExamples';
import {
    CodeHighlighter,
    Counter,
    Lightbox,
    LightboxItem,
    NumberTicker,
} from '@artisan-toolbox/front-awesome/components/WebAwesome';
import '@artisan-toolbox/front-awesome/web-awesome.css';

async function mount(render: () => VNode | VNode[]) {
    const root = document.createElement('div');
    document.body.append(root);
    const app = createApp({ render });
    app.mount(root);
    onTestFinished(() => {
        app.unmount();
        root.remove();
    });
    await vi.dynamicImportSettled();
    return root;
}

function element<K extends keyof HTMLElementTagNameMap>(root: ParentNode, tag: K) {
    const node = root.querySelector(tag);
    if (!node) throw new Error(`Missing ${tag}`);
    return node;
}

const firstImage =
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="640" height="480"%3E%3Crect width="640" height="480" fill="steelblue"/%3E%3C/svg%3E';
const secondImage =
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="640" height="480"%3E%3Crect width="640" height="480" fill="seagreen"/%3E%3C/svg%3E';

function galleryItems() {
    return [firstImage, secondImage].map((src, index) =>
        h(LightboxItem, { src, caption: `Image ${index + 1}`, width: 640, height: 480 }, () =>
            h('img', { src, alt: `Image ${index + 1}`, width: 80, height: 60 }),
        ),
    );
}

test('highlights and copies the exact code, with plain text on grammar failure', async () => {
    const code = ref('const count = 1;\n  console.log(count);');
    const language = ref('js');
    const withoutCopy = ref(false);
    const loaded = vi.fn();
    const failed = vi.fn();
    const root = await mount(() =>
        h(CodeHighlighter, {
            code: code.value,
            language: language.value,
            label: 'JavaScript example',
            withoutCopy: withoutCopy.value,
            onWaLoad: loaded,
            onWaError: failed,
        }),
    );
    const highlighter = element(root, 'wa-code-highlighter');
    const region = page
        .elementLocator(highlighter)
        .getByRole('region', { name: 'JavaScript example' });
    await expect.poll(() => highlighter.matches(':state(highlighted)')).toBe(true);
    expect(loaded).toHaveBeenCalledTimes(1);
    await expect.element(region).toBeVisible();
    expect(highlighter.shadowRoot?.querySelector('code')?.textContent).toBe(code.value);

    await region.hover();
    const copyButton = highlighter.shadowRoot
        ?.querySelector('wa-copy-button')
        ?.shadowRoot?.querySelector('button');
    if (!copyButton) throw new Error('Missing copy button');
    await page.elementLocator(copyButton).click();
    await expect.poll(() => navigator.clipboard.readText()).toBe(code.value);
    withoutCopy.value = true;
    language.value = 'unknown-grammar';
    code.value = '<strong>Plain source</strong>';
    await expect.poll(() => highlighter.matches(':state(error)')).toBe(true);
    expect(failed).toHaveBeenCalledTimes(1);
    expect(highlighter.shadowRoot?.querySelector('code')?.textContent).toBe(code.value);
    expect(highlighter.shadowRoot?.querySelector('wa-copy-button')).toBeNull();
});

test('pauses the counter and finishes only an active countdown while preserving Date and formatter identity', async () => {
    const deadline = new Date('2000-01-01T00:00:00Z');
    const formatter = (value: number) => String(value).padStart(2, '0');
    const paused = ref(true);
    const finished = vi.fn();
    const alreadyFinished = vi.fn();
    const root = await mount(() => [
        h(Counter, { date: deadline, onWaFinish: alreadyFinished }),
        h(Counter, {
            duration: 1100,
            largestUnit: 'seconds',
            valueFormatter: formatter,
            paused: paused.value,
            onWaFinish: finished,
        }),
    ]);
    const [past, active] = root.querySelectorAll('wa-counter');
    if (!past || !active) throw new Error('Missing counters');
    expect(past.date).toBe(deadline);
    expect(active.valueFormatter).toBe(formatter);
    await expect.poll(() => past.matches(':state(finished)')).toBe(true);
    expect(alreadyFinished).not.toHaveBeenCalled();
    await expect
        .poll(() => active.shadowRoot?.querySelector('[part="value"]')?.textContent)
        .toBe('02');
    expect(active.matches(':state(finished)')).toBe(false);
    paused.value = false;
    await expect.poll(() => finished.mock.calls.length, { timeout: 3000 }).toBe(1);
    expect(active.matches(':state(finished)')).toBe(true);
});

test('starts the ticker in view, formats its final number and accepts reactive updates and restart', async () => {
    const value = ref(1250);
    const formatter = (amount: number) =>
        new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'EUR',
        }).format(amount);
    const finished = vi.fn();
    const root = await mount(() =>
        h('div', { style: 'height: 100px; overflow: auto;' }, [
            h('div', { style: 'height: 2000px;' }),
            h(NumberTicker, {
                value: value.value,
                startValue: 1000,
                duration: 50,
                valueFormatter: formatter,
                onWaFinish: finished,
            }),
        ]),
    );
    const ticker = element(root, 'wa-number-ticker');
    expect(ticker.valueFormatter).toBe(formatter);
    expect(finished).not.toHaveBeenCalled();
    ticker.scrollIntoView();
    await expect.poll(() => finished.mock.calls.length).toBe(1);
    await expect.poll(() => ticker.shadowRoot?.textContent).toContain('€1,250.00');
    value.value = 1500;
    await expect.poll(() => finished.mock.calls.length).toBe(2);
    await expect.poll(() => ticker.shadowRoot?.textContent).toContain('€1,500.00');
    ticker.restart();
    await expect.poll(() => finished.mock.calls.length).toBe(3);
    await expect.poll(() => ticker.shadowRoot?.textContent).toContain('€1,500.00');
});

test('opens the lightbox from an item, syncs navigation, preserves cancellation and restores focus', async () => {
    const open = ref(false);
    const index = ref(0);
    const hide = vi.fn((event: Event) => event.preventDefault());
    const cancelClose = ref(true);
    const root = await mount(() =>
        h(
            Lightbox,
            {
                open: open.value,
                index: index.value,
                'onUpdate:open': (value: boolean) => (open.value = value),
                'onUpdate:index': (value: number) => (index.value = value),
                withThumbnails: true,
                loop: true,
                label: 'Gallery',
                onWaHide: cancelClose.value ? hide : undefined,
                style: '--show-duration: 0ms; --hide-duration: 0ms',
            },
            { default: galleryItems, actions: () => h('button', 'Share image') },
        ),
    );
    const lightbox = element(root, 'wa-lightbox');
    const firstItem = element(root, 'wa-lightbox-item');
    const first = page.elementLocator(firstItem).getByRole('link');
    await first.click();
    const dialog = page.getByRole('dialog', { name: 'Gallery' });
    await expect.element(dialog).toBeVisible();
    await expect.poll(() => open.value).toBe(true);
    await expect.element(page.getByRole('button', { name: 'Share image' })).toBeVisible();
    await expect.poll(() => lightbox.currentItem?.caption).toBe('Image 1');

    await userEvent.keyboard('{ArrowLeft}');
    await expect.poll(() => index.value).toBe(1);
    await expect.poll(() => lightbox.currentItem?.caption).toBe('Image 2');
    index.value = 0;
    await expect.poll(() => lightbox.currentItem?.caption).toBe('Image 1');

    await userEvent.keyboard('{Escape}');
    await expect.poll(() => hide.mock.calls.length).toBe(1);
    expect(hide.mock.calls[0]?.[0].target).toBe(lightbox);
    await expect.element(dialog).toBeVisible();
    expect(open.value).toBe(true);
    cancelClose.value = false;
    await userEvent.keyboard('{Escape}');
    await expect.poll(() => open.value).toBe(false);
    await expect
        .poll(() => firstItem.shadowRoot?.activeElement?.matches('a[part="trigger"]'))
        .toBe(true);
});

test('matches native component pixels at narrow and wide widths in both color schemes', async () => {
    await page.viewport(1280, 900);
    await movePointerOutsideExamples();
    const code = 'const count = 1;\nconsole.log(count);';
    const wrap = ref(false);
    const root = await mount(() => [
        h(CodeHighlighter, { code, language: 'js', wrap: wrap.value }),
        h(Counter, { duration: 3000, paused: true, largestUnit: 'seconds' }),
        h(NumberTicker, { value: 1250, duration: 0, eager: true }),
        h(Lightbox, { label: 'Gallery' }, { default: galleryItems }),
    ]);
    const native = document.createElement('div');
    const renderNative = () => {
        native.innerHTML = `
            <wa-code-highlighter language="js"${wrap.value ? ' wrap' : ''}></wa-code-highlighter>
            <wa-counter duration="3000" paused largest-unit="seconds"></wa-counter>
            <wa-number-ticker duration="0" value="1250" eager></wa-number-ticker>
            <wa-lightbox label="Gallery">
                <wa-lightbox-item src='${firstImage}' caption="Image 1" width="640" height="480">
                    <img src='${firstImage}' alt="Image 1" width="80" height="60">
                </wa-lightbox-item>
                <wa-lightbox-item src='${secondImage}' caption="Image 2" width="640" height="480">
                    <img src='${secondImage}' alt="Image 2" width="80" height="60">
                </wa-lightbox-item>
            </wa-lightbox>
        `.replace(/>\s+</g, '><');
        element(native, 'wa-code-highlighter').code = code;
    };
    root.before(native);
    const html = document.documentElement;
    const className = html.className;
    onTestFinished(() => {
        native.remove();
        html.className = className;
    });
    const screenshot = async (element: HTMLElement) => {
        await document.fonts.ready;
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        return page.screenshot({ element, save: false });
    };
    const capture = async (container: HTMLElement) => {
        const highlighter = element(container, 'wa-code-highlighter');
        await expect.poll(() => highlighter.matches(':state(highlighted)')).toBe(true);
        await expect
            .poll(() => element(container, 'wa-number-ticker').shadowRoot?.textContent)
            .toContain('1,250');
        await Promise.all([...container.querySelectorAll('img')].map((image) => image.decode()));
        return screenshot(container);
    };

    for (const styling of ['Web Awesome', 'shared Tailwind theme']) {
        if (styling === 'shared Tailwind theme') {
            await import('./app.css');
            await import('@artisan-toolbox/front-awesome/tailwind.css');
        }
        for (const theme of ['wa-light', 'wa-dark']) {
            html.classList.remove('wa-light', 'wa-dark');
            html.classList.add(theme);
            for (const width of [280, 640]) {
                wrap.value = width === 280;
                renderNative();
                native.style.width = root.style.width = `${width}px`;
                root.hidden = true;
                native.hidden = false;
                const expected = await capture(native);
                native.hidden = true;
                root.hidden = false;
                const actual = await capture(root);
                expect(actual === expected, `${styling}, ${theme} at ${width}px`).toBe(true);
            }
        }
    }

    async function captureOpenGallery(container: HTMLElement) {
        const gallery = element(container, 'wa-lightbox');
        gallery.style.setProperty('--show-duration', '0ms');
        gallery.style.setProperty('--hide-duration', '0ms');
        gallery.withThumbnails = true;
        const opened = new Promise<void>((resolve) =>
            gallery.addEventListener('wa-after-show', () => resolve(), { once: true }),
        );
        gallery.open = true;
        await opened;
        const dialog = gallery.shadowRoot?.querySelector('dialog');
        if (!dialog) throw new Error('Missing Lightbox dialog');
        await Promise.all(
            [...dialog.querySelectorAll<HTMLImageElement>('img[src]')].map((image) =>
                image.decode(),
            ),
        );
        const icons = [...dialog.querySelectorAll('wa-icon')];
        await expect
            .poll(
                () =>
                    icons.length > 0 &&
                    icons.every((icon) => icon.shadowRoot?.querySelector('svg')),
            )
            .toBe(true);
        let pixels = '';
        await expect
            .poll(async () => {
                const frame = await screenshot(dialog);
                const settled = frame === pixels;
                pixels = frame;
                return settled;
            })
            .toBe(true);
        const closed = new Promise<void>((resolve) =>
            gallery.addEventListener('wa-after-hide', () => resolve(), { once: true }),
        );
        gallery.open = false;
        await closed;
        return pixels;
    }

    root.hidden = true;
    native.hidden = false;
    const expected = await captureOpenGallery(native);
    native.hidden = true;
    root.hidden = false;
    const actual = await captureOpenGallery(root);
    expect(actual === expected, 'Open Lightbox with thumbnails in the shared dark theme').toBe(
        true,
    );
});
