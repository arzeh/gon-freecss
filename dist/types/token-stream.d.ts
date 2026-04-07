export class TokenStream {
    /**
     * @param {string[]} tokens
     */
    constructor(tokens: string[]);
    /** @type {string[]} */
    tokens: string[];
    /** @type {number} */
    current: number;
    /**
     * @returns {string}
     */
    read(): string;
    /**
     * @returns {string}
     */
    peek(): string;
    /**
     * @returns {void}
     */
    consume(): void;
}
