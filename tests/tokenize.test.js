import { describe, expect, it } from 'vitest';
import { tokenize } from '../src/tokenize';

describe('tokenize', () => {
  it('regular object', () => {
    const input = `big_factory {
      location "New York City"

      property1 10
      property2 20
      property3 30
    }`;
    const tokens = tokenize(input);

    expect(tokens).toStrictEqual([
      'big_factory', '{',
      'location', 'New York City',
      'property1', '10',
      'property2', '20',
      'property3', '30',
      '}',
    ])
  });
});
