import { describe, expect, it } from 'vitest';
import { calculateRoundedEnd } from './rounded-end.ts';

describe('calculateRoundedEnd', () => {
  it('creates rounded corners using the requested radius', () => {
    const result = calculateRoundedEnd(
      { x: 10, y: 0 },
      { x: 10, y: 10 },
      { x: 0, y: 0 },
      { x: 0, y: 10 },
      2,
    );

    expect(result.radius).toBe(2);
    expect(result.topSidePoint.x).toBeCloseTo(8);
    expect(result.topSidePoint.y).toBeCloseTo(0);
    expect(result.topCapPoint.x).toBeCloseTo(10);
    expect(result.topCapPoint.y).toBeCloseTo(2);
    expect(result.bottomCapPoint.x).toBeCloseTo(10);
    expect(result.bottomCapPoint.y).toBeCloseTo(8);
    expect(result.bottomSidePoint.x).toBeCloseTo(8);
    expect(result.bottomSidePoint.y).toBeCloseTo(10);
    expect(result.path).toContain('A 2 2 0 0 1');
  });

  it('limits the radius to fit the end cap', () => {
    const result = calculateRoundedEnd(
      { x: 10, y: 0 },
      { x: 10, y: 10 },
      { x: 0, y: 0 },
      { x: 0, y: 10 },
      8,
    );

    expect(result.radius).toBeCloseTo(5);
    expect(result.topCapPoint.x).toBeCloseTo(10);
    expect(result.topCapPoint.y).toBeCloseTo(5);
    expect(result.bottomCapPoint.x).toBeCloseTo(10);
    expect(result.bottomCapPoint.y).toBeCloseTo(5);
  });

  it('keeps square corners when the radius is zero', () => {
    const result = calculateRoundedEnd(
      { x: 10, y: 0 },
      { x: 10, y: 10 },
      { x: 0, y: 0 },
      { x: 0, y: 10 },
      0,
    );

    expect(result.path).toBe('M 10 0 L 10 10');
    expect(result.topSidePoint).toEqual({ x: 10, y: 0 });
    expect(result.bottomSidePoint).toEqual({ x: 10, y: 10 });
  });
});
