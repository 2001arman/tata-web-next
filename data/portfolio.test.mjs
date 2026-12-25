// npm test: every image the content points to exists, and every [[Slide Label|words]] link has its slide.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const data = JSON.parse(readFileSync(new URL('./portfolio.json', import.meta.url)));
const assertImage = (path) => assert.ok(existsSync(new URL(`../public/${path}`, import.meta.url)), `missing ${path}`);

test('images exist', () => {
    for (const project of Object.values(data.projects)) {
        [project, ...project.slides, ...project.designCards].forEach(({ image }) => assertImage(image));
    }
    for (const [slug, app] of Object.entries(data.showcase)) {
        for (let i = 1; i <= app.slides; i++) assertImage(`assets/showcase/${slug}/slide-${String(i).padStart(2, '0')}.webp`);
    }
});

test('slide links and badges resolve', () => {
    for (const [slug, project] of Object.entries(data.projects)) {
        const labels = project.slides.map((slide) => slide.label);
        for (const { text } of project.about ?? []) {
            for (const [, label] of text.matchAll(/\[\[(.+?)\|/g)) assert.ok(labels.includes(label), `${slug}: no slide "${label}"`);
        }
        for (const badge of project.badges ?? []) assert.ok(data.badges[badge], `${slug}: no colours for "${badge}"`);
    }
});
