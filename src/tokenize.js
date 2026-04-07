const WHITESPACE = [' ', '\n', '\r', '\t']
/**
 * @param {string} token
 * @returns {boolean}
 */
function isWhitespace(token) {
  return WHITESPACE.includes(token);
}

const SYMBOLS = ['=', ',', ':', '{', '}', '[', ']'];
/**
 * @param {string} token
 * @returns {boolean}
 */
function isSymbol(token) {
  return SYMBOLS.includes(token);
}

const IGNORED = ['=', ',', ':'];
/**
 * @param {string} token
 * @returns {boolean}
 */
function isIgnoredSymbol(token) {
  return IGNORED.includes(token);
}

/**
 * @param {string} input
 */
export function tokenize(input) {
  input = input.replace(/\/\//g, '#')
    .replace(/#.*/g, '')
    .replace(/\/\*[\s\S]+?\*\//gm, '');

  /** @type {string[]} */
  const tokens = [];

  let inString = false;
  let inComment = false;
  let escaped = false;
  let currentToken = '';

  for (let i = 0; i < input.length; i++) {
		if (!inString && !inComment) {
			if (isSymbol(input[i])) {
				if (currentToken !== '') {
					tokens.push(currentToken)
					currentToken = ''
				}

				if (!isIgnoredSymbol(input[i])) {
					currentToken += input[i]
					tokens.push(currentToken)
					currentToken = ''
				}

				continue
			}

			if (isWhitespace(input[i])) {
				if (currentToken !== '') {
					tokens.push(currentToken)
					currentToken = ''
				}

				continue
			}

			if (input[i] === '#') {
				if (currentToken !== '') {
					tokens.push(currentToken)
					currentToken = ''
				}

				inComment = true
				continue
			}

			if (input[i] === '"') {
				if (currentToken !== '') {
					tokens.push(currentToken)
					currentToken = ''
				}

				inString = true
				continue
			}

			currentToken += input[i]
		}

		if (inString) {
			if (escaped) {
				if (input[i] === 'n') {
					currentToken += '\n'
				} else {
					currentToken += input[i]
				}
				escaped = false
			} else if (input[i] === '\\') {
				escaped = true
			} else if (!escaped && input[i] === '"') {
				tokens.push(currentToken)
				currentToken = ''
				inString = false
				continue
			} else {
				currentToken += input[i]
				continue
			}
		}

		if (inComment) {
			if (input[i] === '\n') {
				inComment = false
				continue
			}
		}
	}

	if (currentToken !== '') tokens.push(currentToken)

	return tokens
}
