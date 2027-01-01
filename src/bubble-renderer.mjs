import { BUBBLE_SPRITE_FRAMES, POP_DURATION } from './game.mjs';

const TILE = 256;
export function createBubbleRenderer(ctx, atlas) {
   function drawFrame(x, y, radius, column, row) {
      const size = radius * 2 * TILE / 200;
      ctx.drawImage(atlas, column * TILE, row * TILE, TILE, TILE,
         x - size / 2, y - size / 2, size, size);
   }
   function ready() { return atlas.complete && atlas.naturalWidth === TILE * BUBBLE_SPRITE_FRAMES && atlas.naturalHeight === TILE * 2; }
   return {
      draw(bubble) {
         if (ready()) {
            drawFrame(bubble.x, bubble.y, bubble.radius, bubble.sprite ?? 0, 0);
         } else {
            ctx.fillStyle = 'blue';
            ctx.beginPath();
            ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
         }
      },
      drawPop(pop) {
         const progress = Math.max(0, Math.min(1, pop.age / POP_DURATION));
         ctx.save();
         ctx.globalAlpha *= Math.min(1, (1 - progress) * 4);
         if (ready()) {
            drawFrame(pop.x, pop.y, pop.radius, Math.min(BUBBLE_SPRITE_FRAMES - 1, Math.floor(progress * BUBBLE_SPRITE_FRAMES)), 1);
         } else {
            ctx.strokeStyle = 'rgba(190,230,255,0.9)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(pop.x, pop.y, pop.radius * (1 + progress * 0.3), 0, Math.PI * 2);
            ctx.stroke();
         }
         ctx.restore();
      },
   };
}
