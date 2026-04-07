export class TokenStream {
  /**
   * @param {string[]} tokens
   */
  constructor(tokens) {
    /** @type {string[]} */
    this.tokens = tokens;
    /** @type {number} */
    this.current = 0;
  }

  /**
   * @returns {string}
   */
  read() {
    if (this.current >= this.tokens.length) {
      throw new Error('Out of bounds');
    }

    return this.tokens[this.current++];
  }

  /**
   * @returns {string}
   */
  peek() {
    if (this.current >= this.tokens.length) {
      throw new Error('Out of bounds');
    }

    return this.tokens[this.current];
  }

  /**
   * @returns {void}
   */
  consume() {
    if (this.current >= this.tokens.length) {
      throw new Error('Out of bounds');
    }

    this.current++;
  }
}
