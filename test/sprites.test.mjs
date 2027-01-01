import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createBubbleRenderer } from '../src/bubble-renderer.mjs';
import { BUBBLE_SPRITE_FRAMES, POP_DURATION } from '../src/game.mjs';

test('bubble sprite sheet contains two rows of 256px frames', async () => {
   const atlas = await readFile(new URL('../public/sprites/bubbles.png', import.meta.url));
   assert.equal(atlas.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
   assert.equal(atlas.subarray(12, 16).toString(), 'IHDR');
   assert.equal(atlas.readUInt32BE(16), BUBBLE_SPRITE_FRAMES * 256);
   assert.equal(atlas.readUInt32BE(20), 512);
});

test('renderer selects each pop frame in the second row in order', () => {
   const frames = [];
   const atlas = { complete: true, naturalWidth: 2048, naturalHeight: 512 };
   const ctx = {
      drawImage: (image, x, y) => frames.push([image, x, y]),
      save() {}, restore() {}, globalAlpha: 1,
   };
   const renderer = createBubbleRenderer(ctx, atlas);
   renderer.draw({ x: 0, y: 0, radius: 30, sprite: 3 });
   assert.deepEqual(frames.shift(), [atlas, 3 * 256, 0]);
   for (let frame = 0; frame < BUBBLE_SPRITE_FRAMES; frame++) {
      renderer.drawPop({ x: 0, y: 0, radius: 30, age: (frame + 0.5) * POP_DURATION / BUBBLE_SPRITE_FRAMES });
   }
   assert.deepEqual(frames, Array.from({ length: BUBBLE_SPRITE_FRAMES }, (_, frame) => [atlas, frame * 256, 256]));
});

test('renderer uses geometry until a valid atlas is loaded', () => {
   let circles = 0;
   let sprites = 0;
   const atlas = { complete: false, naturalWidth: 0, naturalHeight: 0 };
   const ctx = {
      arc: () => circles++,
      drawImage: () => sprites++,
      save() {}, restore() {}, beginPath() {}, fill() {}, stroke() {}, globalAlpha: 1,
   };
   const renderer = createBubbleRenderer(ctx, atlas);
   const bubble = { x: 0, y: 0, radius: 30, sprite: 0, age: 0 };
   renderer.draw(bubble);
   renderer.drawPop(bubble);
   Object.assign(atlas, { complete: true, naturalWidth: 1024, naturalHeight: 512 });
   renderer.draw(bubble);
   assert.equal(circles, 3);
   assert.equal(sprites, 0);
   atlas.naturalWidth = 2048;
   renderer.draw(bubble);
   assert.equal(sprites, 1);
});
