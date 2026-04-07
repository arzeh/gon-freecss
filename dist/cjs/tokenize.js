//#region src/tokenize.js
const WHITESPACE = [
	" ",
	"\n",
	"\r",
	"	"
];
/**
* @param {string} token
* @returns {boolean}
*/
function isWhitespace(token) {
	return WHITESPACE.includes(token);
}
const SYMBOLS = [
	"=",
	",",
	":",
	"{",
	"}",
	"[",
	"]"
];
/**
* @param {string} token
* @returns {boolean}
*/
function isSymbol(token) {
	return SYMBOLS.includes(token);
}
const IGNORED = [
	"=",
	",",
	":"
];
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
function tokenize(input) {
	input = input.replace(/\/\//g, "#").replace(/#.*/g, "").replace(/\/\*[\s\S]+?\*\//gm, "");
	/** @type {string[]} */
	const tokens = [];
	let inString = false;
	let inComment = false;
	let escaped = false;
	let currentToken = "";
	for (let i = 0; i < input.length; i++) {
		if (!inString && !inComment) {
			if (isSymbol(input[i])) {
				if (currentToken !== "") {
					tokens.push(currentToken);
					currentToken = "";
				}
				if (!isIgnoredSymbol(input[i])) {
					currentToken += input[i];
					tokens.push(currentToken);
					currentToken = "";
				}
				continue;
			}
			if (isWhitespace(input[i])) {
				if (currentToken !== "") {
					tokens.push(currentToken);
					currentToken = "";
				}
				continue;
			}
			if (input[i] === "#") {
				if (currentToken !== "") {
					tokens.push(currentToken);
					currentToken = "";
				}
				inComment = true;
				continue;
			}
			if (input[i] === "\"") {
				if (currentToken !== "") {
					tokens.push(currentToken);
					currentToken = "";
				}
				inString = true;
				continue;
			}
			currentToken += input[i];
		}
		if (inString) if (escaped) {
			if (input[i] === "n") currentToken += "\n";
			else currentToken += input[i];
			escaped = false;
		} else if (input[i] === "\\") escaped = true;
		else if (!escaped && input[i] === "\"") {
			tokens.push(currentToken);
			currentToken = "";
			inString = false;
			continue;
		} else {
			currentToken += input[i];
			continue;
		}
		if (inComment) {
			if (input[i] === "\n") {
				inComment = false;
				continue;
			}
		}
	}
	if (currentToken !== "") tokens.push(currentToken);
	return tokens;
}
//#endregion
exports.tokenize = tokenize;

//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidG9rZW5pemUuanMiLCJuYW1lcyI6W10sInNvdXJjZXMiOlsiLi4vLi4vc3JjL3Rva2VuaXplLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IFdISVRFU1BBQ0UgPSBbJyAnLCAnXFxuJywgJ1xccicsICdcXHQnXVxuLyoqXG4gKiBAcGFyYW0ge3N0cmluZ30gdG9rZW5cbiAqIEByZXR1cm5zIHtib29sZWFufVxuICovXG5mdW5jdGlvbiBpc1doaXRlc3BhY2UodG9rZW4pIHtcbiAgcmV0dXJuIFdISVRFU1BBQ0UuaW5jbHVkZXModG9rZW4pO1xufVxuXG5jb25zdCBTWU1CT0xTID0gWyc9JywgJywnLCAnOicsICd7JywgJ30nLCAnWycsICddJ107XG4vKipcbiAqIEBwYXJhbSB7c3RyaW5nfSB0b2tlblxuICogQHJldHVybnMge2Jvb2xlYW59XG4gKi9cbmZ1bmN0aW9uIGlzU3ltYm9sKHRva2VuKSB7XG4gIHJldHVybiBTWU1CT0xTLmluY2x1ZGVzKHRva2VuKTtcbn1cblxuY29uc3QgSUdOT1JFRCA9IFsnPScsICcsJywgJzonXTtcbi8qKlxuICogQHBhcmFtIHtzdHJpbmd9IHRva2VuXG4gKiBAcmV0dXJucyB7Ym9vbGVhbn1cbiAqL1xuZnVuY3Rpb24gaXNJZ25vcmVkU3ltYm9sKHRva2VuKSB7XG4gIHJldHVybiBJR05PUkVELmluY2x1ZGVzKHRva2VuKTtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge3N0cmluZ30gaW5wdXRcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRva2VuaXplKGlucHV0KSB7XG4gIGlucHV0ID0gaW5wdXQucmVwbGFjZSgvXFwvXFwvL2csICcjJylcbiAgICAucmVwbGFjZSgvIy4qL2csICcnKVxuICAgIC5yZXBsYWNlKC9cXC9cXCpbXFxzXFxTXSs/XFwqXFwvL2dtLCAnJyk7XG5cbiAgLyoqIEB0eXBlIHtzdHJpbmdbXX0gKi9cbiAgY29uc3QgdG9rZW5zID0gW107XG5cbiAgbGV0IGluU3RyaW5nID0gZmFsc2U7XG4gIGxldCBpbkNvbW1lbnQgPSBmYWxzZTtcbiAgbGV0IGVzY2FwZWQgPSBmYWxzZTtcbiAgbGV0IGN1cnJlbnRUb2tlbiA9ICcnO1xuXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgaW5wdXQubGVuZ3RoOyBpKyspIHtcblx0XHRpZiAoIWluU3RyaW5nICYmICFpbkNvbW1lbnQpIHtcblx0XHRcdGlmIChpc1N5bWJvbChpbnB1dFtpXSkpIHtcblx0XHRcdFx0aWYgKGN1cnJlbnRUb2tlbiAhPT0gJycpIHtcblx0XHRcdFx0XHR0b2tlbnMucHVzaChjdXJyZW50VG9rZW4pXG5cdFx0XHRcdFx0Y3VycmVudFRva2VuID0gJydcblx0XHRcdFx0fVxuXG5cdFx0XHRcdGlmICghaXNJZ25vcmVkU3ltYm9sKGlucHV0W2ldKSkge1xuXHRcdFx0XHRcdGN1cnJlbnRUb2tlbiArPSBpbnB1dFtpXVxuXHRcdFx0XHRcdHRva2Vucy5wdXNoKGN1cnJlbnRUb2tlbilcblx0XHRcdFx0XHRjdXJyZW50VG9rZW4gPSAnJ1xuXHRcdFx0XHR9XG5cblx0XHRcdFx0Y29udGludWVcblx0XHRcdH1cblxuXHRcdFx0aWYgKGlzV2hpdGVzcGFjZShpbnB1dFtpXSkpIHtcblx0XHRcdFx0aWYgKGN1cnJlbnRUb2tlbiAhPT0gJycpIHtcblx0XHRcdFx0XHR0b2tlbnMucHVzaChjdXJyZW50VG9rZW4pXG5cdFx0XHRcdFx0Y3VycmVudFRva2VuID0gJydcblx0XHRcdFx0fVxuXG5cdFx0XHRcdGNvbnRpbnVlXG5cdFx0XHR9XG5cblx0XHRcdGlmIChpbnB1dFtpXSA9PT0gJyMnKSB7XG5cdFx0XHRcdGlmIChjdXJyZW50VG9rZW4gIT09ICcnKSB7XG5cdFx0XHRcdFx0dG9rZW5zLnB1c2goY3VycmVudFRva2VuKVxuXHRcdFx0XHRcdGN1cnJlbnRUb2tlbiA9ICcnXG5cdFx0XHRcdH1cblxuXHRcdFx0XHRpbkNvbW1lbnQgPSB0cnVlXG5cdFx0XHRcdGNvbnRpbnVlXG5cdFx0XHR9XG5cblx0XHRcdGlmIChpbnB1dFtpXSA9PT0gJ1wiJykge1xuXHRcdFx0XHRpZiAoY3VycmVudFRva2VuICE9PSAnJykge1xuXHRcdFx0XHRcdHRva2Vucy5wdXNoKGN1cnJlbnRUb2tlbilcblx0XHRcdFx0XHRjdXJyZW50VG9rZW4gPSAnJ1xuXHRcdFx0XHR9XG5cblx0XHRcdFx0aW5TdHJpbmcgPSB0cnVlXG5cdFx0XHRcdGNvbnRpbnVlXG5cdFx0XHR9XG5cblx0XHRcdGN1cnJlbnRUb2tlbiArPSBpbnB1dFtpXVxuXHRcdH1cblxuXHRcdGlmIChpblN0cmluZykge1xuXHRcdFx0aWYgKGVzY2FwZWQpIHtcblx0XHRcdFx0aWYgKGlucHV0W2ldID09PSAnbicpIHtcblx0XHRcdFx0XHRjdXJyZW50VG9rZW4gKz0gJ1xcbidcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRjdXJyZW50VG9rZW4gKz0gaW5wdXRbaV1cblx0XHRcdFx0fVxuXHRcdFx0XHRlc2NhcGVkID0gZmFsc2Vcblx0XHRcdH0gZWxzZSBpZiAoaW5wdXRbaV0gPT09ICdcXFxcJykge1xuXHRcdFx0XHRlc2NhcGVkID0gdHJ1ZVxuXHRcdFx0fSBlbHNlIGlmICghZXNjYXBlZCAmJiBpbnB1dFtpXSA9PT0gJ1wiJykge1xuXHRcdFx0XHR0b2tlbnMucHVzaChjdXJyZW50VG9rZW4pXG5cdFx0XHRcdGN1cnJlbnRUb2tlbiA9ICcnXG5cdFx0XHRcdGluU3RyaW5nID0gZmFsc2Vcblx0XHRcdFx0Y29udGludWVcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGN1cnJlbnRUb2tlbiArPSBpbnB1dFtpXVxuXHRcdFx0XHRjb250aW51ZVxuXHRcdFx0fVxuXHRcdH1cblxuXHRcdGlmIChpbkNvbW1lbnQpIHtcblx0XHRcdGlmIChpbnB1dFtpXSA9PT0gJ1xcbicpIHtcblx0XHRcdFx0aW5Db21tZW50ID0gZmFsc2Vcblx0XHRcdFx0Y29udGludWVcblx0XHRcdH1cblx0XHR9XG5cdH1cblxuXHRpZiAoY3VycmVudFRva2VuICE9PSAnJykgdG9rZW5zLnB1c2goY3VycmVudFRva2VuKVxuXG5cdHJldHVybiB0b2tlbnNcbn1cbiJdLCJtYXBwaW5ncyI6IjtBQUFBLE1BQU0sYUFBYTtDQUFDO0NBQUs7Q0FBTTtDQUFNO0NBQUs7Ozs7O0FBSzFDLFNBQVMsYUFBYSxPQUFPO0FBQzNCLFFBQU8sV0FBVyxTQUFTLE1BQU07O0FBR25DLE1BQU0sVUFBVTtDQUFDO0NBQUs7Q0FBSztDQUFLO0NBQUs7Q0FBSztDQUFLO0NBQUk7Ozs7O0FBS25ELFNBQVMsU0FBUyxPQUFPO0FBQ3ZCLFFBQU8sUUFBUSxTQUFTLE1BQU07O0FBR2hDLE1BQU0sVUFBVTtDQUFDO0NBQUs7Q0FBSztDQUFJOzs7OztBQUsvQixTQUFTLGdCQUFnQixPQUFPO0FBQzlCLFFBQU8sUUFBUSxTQUFTLE1BQU07Ozs7O0FBTWhDLFNBQWdCLFNBQVMsT0FBTztBQUM5QixTQUFRLE1BQU0sUUFBUSxTQUFTLElBQUksQ0FDaEMsUUFBUSxRQUFRLEdBQUcsQ0FDbkIsUUFBUSxzQkFBc0IsR0FBRzs7Q0FHcEMsTUFBTSxTQUFTLEVBQUU7Q0FFakIsSUFBSSxXQUFXO0NBQ2YsSUFBSSxZQUFZO0NBQ2hCLElBQUksVUFBVTtDQUNkLElBQUksZUFBZTtBQUVuQixNQUFLLElBQUksSUFBSSxHQUFHLElBQUksTUFBTSxRQUFRLEtBQUs7QUFDdkMsTUFBSSxDQUFDLFlBQVksQ0FBQyxXQUFXO0FBQzVCLE9BQUksU0FBUyxNQUFNLEdBQUcsRUFBRTtBQUN2QixRQUFJLGlCQUFpQixJQUFJO0FBQ3hCLFlBQU8sS0FBSyxhQUFhO0FBQ3pCLG9CQUFlOztBQUdoQixRQUFJLENBQUMsZ0JBQWdCLE1BQU0sR0FBRyxFQUFFO0FBQy9CLHFCQUFnQixNQUFNO0FBQ3RCLFlBQU8sS0FBSyxhQUFhO0FBQ3pCLG9CQUFlOztBQUdoQjs7QUFHRCxPQUFJLGFBQWEsTUFBTSxHQUFHLEVBQUU7QUFDM0IsUUFBSSxpQkFBaUIsSUFBSTtBQUN4QixZQUFPLEtBQUssYUFBYTtBQUN6QixvQkFBZTs7QUFHaEI7O0FBR0QsT0FBSSxNQUFNLE9BQU8sS0FBSztBQUNyQixRQUFJLGlCQUFpQixJQUFJO0FBQ3hCLFlBQU8sS0FBSyxhQUFhO0FBQ3pCLG9CQUFlOztBQUdoQixnQkFBWTtBQUNaOztBQUdELE9BQUksTUFBTSxPQUFPLE1BQUs7QUFDckIsUUFBSSxpQkFBaUIsSUFBSTtBQUN4QixZQUFPLEtBQUssYUFBYTtBQUN6QixvQkFBZTs7QUFHaEIsZUFBVztBQUNYOztBQUdELG1CQUFnQixNQUFNOztBQUd2QixNQUFJLFNBQ0gsS0FBSSxTQUFTO0FBQ1osT0FBSSxNQUFNLE9BQU8sSUFDaEIsaUJBQWdCO09BRWhCLGlCQUFnQixNQUFNO0FBRXZCLGFBQVU7YUFDQSxNQUFNLE9BQU8sS0FDdkIsV0FBVTtXQUNBLENBQUMsV0FBVyxNQUFNLE9BQU8sTUFBSztBQUN4QyxVQUFPLEtBQUssYUFBYTtBQUN6QixrQkFBZTtBQUNmLGNBQVc7QUFDWDtTQUNNO0FBQ04sbUJBQWdCLE1BQU07QUFDdEI7O0FBSUYsTUFBSTtPQUNDLE1BQU0sT0FBTyxNQUFNO0FBQ3RCLGdCQUFZO0FBQ1o7Ozs7QUFLSCxLQUFJLGlCQUFpQixHQUFJLFFBQU8sS0FBSyxhQUFhO0FBRWxELFFBQU8ifQ==