/**
 * @typedef {Object} GonObject
 * @property {GonObject[]} children_array
 * @property {string} [name]
 * @property {'string' | 'object' | 'array'} [type]
 * @property {unknown} [value]
 */

import { TokenStream } from './token-stream.js'
import { tokenize } from './tokenize.js'

/**
 * @param {import('./token-stream.js').TokenStream} [tokens]
 * @returns {GonObject}
 */
function parseTokens(tokens) {
  /** @type {GonObject} */
	let result = {
		children_array: [],
	}

	if (tokens.peek() === '{') {
		result.type = 'object'
		tokens.consume()

		while (tokens.peek() !== '}') {
			const name = tokens.read()

			result.children_array.push(parseTokens(tokens))
			result.children_array[result.children_array.length - 1].name = name
		}
		tokens.consume()
	} else if (tokens.peek() === '[') {
		result.type = 'array'
		tokens.consume()

		while (tokens.peek() !== ']') {
			result.children_array.push(parseTokens(tokens))
		}
		tokens.consume()
	} else {
		result.type = 'string'
		result.value = tokens.read()
	}

	return result
}

/**
 * @param {GonObject} resource
 * @param {(key: string) => string} [findText]
 */
export function normalize(resource, findText) {
	if (resource.type === 'string' && !resource.name) {
		return findText ? findText(resource.value) : resource.value
	} else if (resource.type === 'string') {
		return [resource.name, findText ? findText(resource.value) : resource.value]
	} else if (resource.type === 'array' && !resource.name) {
		return resource.children_array.map(i => normalize(i, findText))
	} else if (resource.type === 'array') {
		return [resource.name, resource.children_array.map(i => normalize(i, findText))]
	} else if (resource.type === 'object' && !resource.name) {
		return Object.fromEntries(resource.children_array.map(i => normalize(i, findText)))
	} else if (resource.type === 'object' && resource.children_array) {
    const repeatedKeys = resource.children_array.reduce((acc, item) => {
      acc[item.name] ||= 0;
      acc[item.name]++;
      return acc;
    }, {});

    for (const key in repeatedKeys) {
      const count = repeatedKeys[key];
      if (count === 1) continue;

      const children = resource.children_array.filter(i => i.name === key);
      resource.children_array = resource.children_array.filter(i => i.name !== key);
      resource.children_array.push({
        children_array: children.map(item => {
          delete item.name;
          return item;
        }),
        name: key,
        type: 'array',
      });
    }
		return [resource.name, Object.fromEntries(resource.children_array.map(i => normalize(i, findText)))]
	} else if (resource.type === 'object') {
		return [resource.name, {}]
	}

	throw new Error('Unknown gon value')
}

/**
 * @param {string} input
 * @param {(key: string) => string} [findText]
 * @returns {Record<string, unknown>}
 */
export function parse(input, findText) {
  const tokens = new TokenStream(tokenize(`{ ${input} }`));
  return normalize(parseTokens(tokens), findText);
}
