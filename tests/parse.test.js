import { describe, expect, it } from 'vitest';
import parse from '../src/main';

describe('parse', () => {
  it('regular object', () => {
    const input = `big_factory {
      location "New York City"

      property1 10
      property2 20
      property3 30
    }`;
    const gon = parse(input);
    expect(gon).toMatchObject({
      big_factory: {
        location: 'New York City',
        property1: '10',
        property2: '20',
        property3: '30',
      },
    });
  });

  it('regular array', () => {
    const input = `weekend[sunday saturday]`;
    const gon = parse(input);
    expect(gon).toMatchObject({
      weekend: ['sunday', 'saturday'],
    });
  });

  it('combined object', () => {
    const input = `pool {
      weekend [sunday saturday]
      get_item Item1
      get_item Item2
      get_item Item3
    }`;
    const gon = parse(input);
    expect(gon).toMatchObject({
      pool: {
        get_item: ['Item1', 'Item2', 'Item3'],
        weekend: ['sunday', 'saturday'],
      },
    });
  });
});
