import { rooms, STAGE } from './rooms';

describe('rooms', () => {
  it.each(rooms)('keeps everything in the $name on the stage', ({ placements }) => {
    expect(new Set(placements.map(({ id }) => id)).size).toBe(placements.length);
    for (const { left, top, width, height } of placements) {
      expect(left).toBeGreaterThanOrEqual(0);
      expect(top).toBeGreaterThanOrEqual(0);
      expect(left + width).toBeLessThanOrEqual(STAGE.width);
      expect(top + height).toBeLessThanOrEqual(STAGE.height);
    }
  });
});
