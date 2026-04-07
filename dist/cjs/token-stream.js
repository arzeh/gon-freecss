//#region src/token-stream.js
var TokenStream = class {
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
		if (this.current >= this.tokens.length) throw new Error("Out of bounds");
		return this.tokens[this.current++];
	}
	/**
	* @returns {string}
	*/
	peek() {
		if (this.current >= this.tokens.length) throw new Error("Out of bounds");
		return this.tokens[this.current];
	}
	/**
	* @returns {void}
	*/
	consume() {
		if (this.current >= this.tokens.length) throw new Error("Out of bounds");
		this.current++;
	}
};
//#endregion
exports.TokenStream = TokenStream;

//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidG9rZW4tc3RyZWFtLmpzIiwibmFtZXMiOltdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy90b2tlbi1zdHJlYW0uanMiXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGNsYXNzIFRva2VuU3RyZWFtIHtcbiAgLyoqXG4gICAqIEBwYXJhbSB7c3RyaW5nW119IHRva2Vuc1xuICAgKi9cbiAgY29uc3RydWN0b3IodG9rZW5zKSB7XG4gICAgLyoqIEB0eXBlIHtzdHJpbmdbXX0gKi9cbiAgICB0aGlzLnRva2VucyA9IHRva2VucztcbiAgICAvKiogQHR5cGUge251bWJlcn0gKi9cbiAgICB0aGlzLmN1cnJlbnQgPSAwO1xuICB9XG5cbiAgLyoqXG4gICAqIEByZXR1cm5zIHtzdHJpbmd9XG4gICAqL1xuICByZWFkKCkge1xuICAgIGlmICh0aGlzLmN1cnJlbnQgPj0gdGhpcy50b2tlbnMubGVuZ3RoKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ091dCBvZiBib3VuZHMnKTtcbiAgICB9XG5cbiAgICByZXR1cm4gdGhpcy50b2tlbnNbdGhpcy5jdXJyZW50KytdO1xuICB9XG5cbiAgLyoqXG4gICAqIEByZXR1cm5zIHtzdHJpbmd9XG4gICAqL1xuICBwZWVrKCkge1xuICAgIGlmICh0aGlzLmN1cnJlbnQgPj0gdGhpcy50b2tlbnMubGVuZ3RoKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ091dCBvZiBib3VuZHMnKTtcbiAgICB9XG5cbiAgICByZXR1cm4gdGhpcy50b2tlbnNbdGhpcy5jdXJyZW50XTtcbiAgfVxuXG4gIC8qKlxuICAgKiBAcmV0dXJucyB7dm9pZH1cbiAgICovXG4gIGNvbnN1bWUoKSB7XG4gICAgaWYgKHRoaXMuY3VycmVudCA+PSB0aGlzLnRva2Vucy5sZW5ndGgpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignT3V0IG9mIGJvdW5kcycpO1xuICAgIH1cblxuICAgIHRoaXMuY3VycmVudCsrO1xuICB9XG59XG4iXSwibWFwcGluZ3MiOiI7QUFBQSxJQUFhLGNBQWIsTUFBeUI7Ozs7Q0FJdkIsWUFBWSxRQUFROztBQUVsQixPQUFLLFNBQVM7O0FBRWQsT0FBSyxVQUFVOzs7OztDQU1qQixPQUFPO0FBQ0wsTUFBSSxLQUFLLFdBQVcsS0FBSyxPQUFPLE9BQzlCLE9BQU0sSUFBSSxNQUFNLGdCQUFnQjtBQUdsQyxTQUFPLEtBQUssT0FBTyxLQUFLOzs7OztDQU0xQixPQUFPO0FBQ0wsTUFBSSxLQUFLLFdBQVcsS0FBSyxPQUFPLE9BQzlCLE9BQU0sSUFBSSxNQUFNLGdCQUFnQjtBQUdsQyxTQUFPLEtBQUssT0FBTyxLQUFLOzs7OztDQU0xQixVQUFVO0FBQ1IsTUFBSSxLQUFLLFdBQVcsS0FBSyxPQUFPLE9BQzlCLE9BQU0sSUFBSSxNQUFNLGdCQUFnQjtBQUdsQyxPQUFLIn0=