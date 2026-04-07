const require_token_stream = require("./token-stream.js");
const require_tokenize = require("./tokenize.js");
//#region src/parse.js
/**
* @typedef {Object} GonObject
* @property {GonObject[]} children_array
* @property {string} [name]
* @property {'string' | 'object' | 'array'} [type]
* @property {unknown} [value]
*/
/**
* @param {import('./token-stream.js').TokenStream} [tokens]
* @returns {GonObject}
*/
function parseTokens(tokens) {
	/** @type {GonObject} */
	let result = { children_array: [] };
	if (tokens.peek() === "{") {
		result.type = "object";
		tokens.consume();
		while (tokens.peek() !== "}") {
			const name = tokens.read();
			result.children_array.push(parseTokens(tokens));
			result.children_array[result.children_array.length - 1].name = name;
		}
		tokens.consume();
	} else if (tokens.peek() === "[") {
		result.type = "array";
		tokens.consume();
		while (tokens.peek() !== "]") result.children_array.push(parseTokens(tokens));
		tokens.consume();
	} else {
		result.type = "string";
		result.value = tokens.read();
	}
	return result;
}
/**
* @param {GonObject} resource
* @param {(key: string) => string} [findText]
*/
function normalize(resource, findText) {
	if (resource.type === "string" && !resource.name) return findText ? findText(resource.value) : resource.value;
	else if (resource.type === "string") return [resource.name, findText ? findText(resource.value) : resource.value];
	else if (resource.type === "array" && !resource.name) return resource.children_array.map((i) => normalize(i, findText));
	else if (resource.type === "array") return [resource.name, resource.children_array.map((i) => normalize(i, findText))];
	else if (resource.type === "object" && !resource.name) return Object.fromEntries(resource.children_array.map((i) => normalize(i, findText)));
	else if (resource.type === "object" && resource.children_array) {
		const repeatedKeys = resource.children_array.reduce((acc, item) => {
			acc[item.name] ||= 0;
			acc[item.name]++;
			return acc;
		}, {});
		for (const key in repeatedKeys) {
			if (repeatedKeys[key] === 1) continue;
			const children = resource.children_array.filter((i) => i.name === key);
			resource.children_array = resource.children_array.filter((i) => i.name !== key);
			resource.children_array.push({
				children_array: children.map((item) => {
					delete item.name;
					return item;
				}),
				name: key,
				type: "array"
			});
		}
		return [resource.name, Object.fromEntries(resource.children_array.map((i) => normalize(i, findText)))];
	} else if (resource.type === "object") return [resource.name, {}];
	throw new Error("Unknown gon value");
}
/**
* @param {string} input
* @param {(key: string) => string} [findText]
* @returns {Record<string, unknown>}
*/
function parse(input, findText) {
	return normalize(parseTokens(new require_token_stream.TokenStream(require_tokenize.tokenize(`{ ${input} }`))), findText);
}
//#endregion
exports.parse = parse;

//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicGFyc2UuanMiLCJuYW1lcyI6WyJUb2tlblN0cmVhbSIsInRva2VuaXplIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL3BhcnNlLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogQHR5cGVkZWYge09iamVjdH0gR29uT2JqZWN0XG4gKiBAcHJvcGVydHkge0dvbk9iamVjdFtdfSBjaGlsZHJlbl9hcnJheVxuICogQHByb3BlcnR5IHtzdHJpbmd9IFtuYW1lXVxuICogQHByb3BlcnR5IHsnc3RyaW5nJyB8ICdvYmplY3QnIHwgJ2FycmF5J30gW3R5cGVdXG4gKiBAcHJvcGVydHkge3Vua25vd259IFt2YWx1ZV1cbiAqL1xuXG5pbXBvcnQgeyBUb2tlblN0cmVhbSB9IGZyb20gJy4vdG9rZW4tc3RyZWFtLmpzJ1xuaW1wb3J0IHsgdG9rZW5pemUgfSBmcm9tICcuL3Rva2VuaXplLmpzJ1xuXG4vKipcbiAqIEBwYXJhbSB7aW1wb3J0KCcuL3Rva2VuLXN0cmVhbS5qcycpLlRva2VuU3RyZWFtfSBbdG9rZW5zXVxuICogQHJldHVybnMge0dvbk9iamVjdH1cbiAqL1xuZnVuY3Rpb24gcGFyc2VUb2tlbnModG9rZW5zKSB7XG4gIC8qKiBAdHlwZSB7R29uT2JqZWN0fSAqL1xuXHRsZXQgcmVzdWx0ID0ge1xuXHRcdGNoaWxkcmVuX2FycmF5OiBbXSxcblx0fVxuXG5cdGlmICh0b2tlbnMucGVlaygpID09PSAneycpIHtcblx0XHRyZXN1bHQudHlwZSA9ICdvYmplY3QnXG5cdFx0dG9rZW5zLmNvbnN1bWUoKVxuXG5cdFx0d2hpbGUgKHRva2Vucy5wZWVrKCkgIT09ICd9Jykge1xuXHRcdFx0Y29uc3QgbmFtZSA9IHRva2Vucy5yZWFkKClcblxuXHRcdFx0cmVzdWx0LmNoaWxkcmVuX2FycmF5LnB1c2gocGFyc2VUb2tlbnModG9rZW5zKSlcblx0XHRcdHJlc3VsdC5jaGlsZHJlbl9hcnJheVtyZXN1bHQuY2hpbGRyZW5fYXJyYXkubGVuZ3RoIC0gMV0ubmFtZSA9IG5hbWVcblx0XHR9XG5cdFx0dG9rZW5zLmNvbnN1bWUoKVxuXHR9IGVsc2UgaWYgKHRva2Vucy5wZWVrKCkgPT09ICdbJykge1xuXHRcdHJlc3VsdC50eXBlID0gJ2FycmF5J1xuXHRcdHRva2Vucy5jb25zdW1lKClcblxuXHRcdHdoaWxlICh0b2tlbnMucGVlaygpICE9PSAnXScpIHtcblx0XHRcdHJlc3VsdC5jaGlsZHJlbl9hcnJheS5wdXNoKHBhcnNlVG9rZW5zKHRva2VucykpXG5cdFx0fVxuXHRcdHRva2Vucy5jb25zdW1lKClcblx0fSBlbHNlIHtcblx0XHRyZXN1bHQudHlwZSA9ICdzdHJpbmcnXG5cdFx0cmVzdWx0LnZhbHVlID0gdG9rZW5zLnJlYWQoKVxuXHR9XG5cblx0cmV0dXJuIHJlc3VsdFxufVxuXG4vKipcbiAqIEBwYXJhbSB7R29uT2JqZWN0fSByZXNvdXJjZVxuICogQHBhcmFtIHsoa2V5OiBzdHJpbmcpID0+IHN0cmluZ30gW2ZpbmRUZXh0XVxuICovXG5leHBvcnQgZnVuY3Rpb24gbm9ybWFsaXplKHJlc291cmNlLCBmaW5kVGV4dCkge1xuXHRpZiAocmVzb3VyY2UudHlwZSA9PT0gJ3N0cmluZycgJiYgIXJlc291cmNlLm5hbWUpIHtcblx0XHRyZXR1cm4gZmluZFRleHQgPyBmaW5kVGV4dChyZXNvdXJjZS52YWx1ZSkgOiByZXNvdXJjZS52YWx1ZVxuXHR9IGVsc2UgaWYgKHJlc291cmNlLnR5cGUgPT09ICdzdHJpbmcnKSB7XG5cdFx0cmV0dXJuIFtyZXNvdXJjZS5uYW1lLCBmaW5kVGV4dCA/IGZpbmRUZXh0KHJlc291cmNlLnZhbHVlKSA6IHJlc291cmNlLnZhbHVlXVxuXHR9IGVsc2UgaWYgKHJlc291cmNlLnR5cGUgPT09ICdhcnJheScgJiYgIXJlc291cmNlLm5hbWUpIHtcblx0XHRyZXR1cm4gcmVzb3VyY2UuY2hpbGRyZW5fYXJyYXkubWFwKGkgPT4gbm9ybWFsaXplKGksIGZpbmRUZXh0KSlcblx0fSBlbHNlIGlmIChyZXNvdXJjZS50eXBlID09PSAnYXJyYXknKSB7XG5cdFx0cmV0dXJuIFtyZXNvdXJjZS5uYW1lLCByZXNvdXJjZS5jaGlsZHJlbl9hcnJheS5tYXAoaSA9PiBub3JtYWxpemUoaSwgZmluZFRleHQpKV1cblx0fSBlbHNlIGlmIChyZXNvdXJjZS50eXBlID09PSAnb2JqZWN0JyAmJiAhcmVzb3VyY2UubmFtZSkge1xuXHRcdHJldHVybiBPYmplY3QuZnJvbUVudHJpZXMocmVzb3VyY2UuY2hpbGRyZW5fYXJyYXkubWFwKGkgPT4gbm9ybWFsaXplKGksIGZpbmRUZXh0KSkpXG5cdH0gZWxzZSBpZiAocmVzb3VyY2UudHlwZSA9PT0gJ29iamVjdCcgJiYgcmVzb3VyY2UuY2hpbGRyZW5fYXJyYXkpIHtcbiAgICBjb25zdCByZXBlYXRlZEtleXMgPSByZXNvdXJjZS5jaGlsZHJlbl9hcnJheS5yZWR1Y2UoKGFjYywgaXRlbSkgPT4ge1xuICAgICAgYWNjW2l0ZW0ubmFtZV0gfHw9IDA7XG4gICAgICBhY2NbaXRlbS5uYW1lXSsrO1xuICAgICAgcmV0dXJuIGFjYztcbiAgICB9LCB7fSk7XG5cbiAgICBmb3IgKGNvbnN0IGtleSBpbiByZXBlYXRlZEtleXMpIHtcbiAgICAgIGNvbnN0IGNvdW50ID0gcmVwZWF0ZWRLZXlzW2tleV07XG4gICAgICBpZiAoY291bnQgPT09IDEpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBjaGlsZHJlbiA9IHJlc291cmNlLmNoaWxkcmVuX2FycmF5LmZpbHRlcihpID0+IGkubmFtZSA9PT0ga2V5KTtcbiAgICAgIHJlc291cmNlLmNoaWxkcmVuX2FycmF5ID0gcmVzb3VyY2UuY2hpbGRyZW5fYXJyYXkuZmlsdGVyKGkgPT4gaS5uYW1lICE9PSBrZXkpO1xuICAgICAgcmVzb3VyY2UuY2hpbGRyZW5fYXJyYXkucHVzaCh7XG4gICAgICAgIGNoaWxkcmVuX2FycmF5OiBjaGlsZHJlbi5tYXAoaXRlbSA9PiB7XG4gICAgICAgICAgZGVsZXRlIGl0ZW0ubmFtZTtcbiAgICAgICAgICByZXR1cm4gaXRlbTtcbiAgICAgICAgfSksXG4gICAgICAgIG5hbWU6IGtleSxcbiAgICAgICAgdHlwZTogJ2FycmF5JyxcbiAgICAgIH0pO1xuICAgIH1cblx0XHRyZXR1cm4gW3Jlc291cmNlLm5hbWUsIE9iamVjdC5mcm9tRW50cmllcyhyZXNvdXJjZS5jaGlsZHJlbl9hcnJheS5tYXAoaSA9PiBub3JtYWxpemUoaSwgZmluZFRleHQpKSldXG5cdH0gZWxzZSBpZiAocmVzb3VyY2UudHlwZSA9PT0gJ29iamVjdCcpIHtcblx0XHRyZXR1cm4gW3Jlc291cmNlLm5hbWUsIHt9XVxuXHR9XG5cblx0dGhyb3cgbmV3IEVycm9yKCdVbmtub3duIGdvbiB2YWx1ZScpXG59XG5cbi8qKlxuICogQHBhcmFtIHtzdHJpbmd9IGlucHV0XG4gKiBAcGFyYW0geyhrZXk6IHN0cmluZykgPT4gc3RyaW5nfSBbZmluZFRleHRdXG4gKiBAcmV0dXJucyB7UmVjb3JkPHN0cmluZywgdW5rbm93bj59XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZShpbnB1dCwgZmluZFRleHQpIHtcbiAgY29uc3QgdG9rZW5zID0gbmV3IFRva2VuU3RyZWFtKHRva2VuaXplKGB7ICR7aW5wdXR9IH1gKSk7XG4gIHJldHVybiBub3JtYWxpemUocGFyc2VUb2tlbnModG9rZW5zKSwgZmluZFRleHQpO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7OztBQWVBLFNBQVMsWUFBWSxRQUFROztDQUU1QixJQUFJLFNBQVMsRUFDWixnQkFBZ0IsRUFBRSxFQUNsQjtBQUVELEtBQUksT0FBTyxNQUFNLEtBQUssS0FBSztBQUMxQixTQUFPLE9BQU87QUFDZCxTQUFPLFNBQVM7QUFFaEIsU0FBTyxPQUFPLE1BQU0sS0FBSyxLQUFLO0dBQzdCLE1BQU0sT0FBTyxPQUFPLE1BQU07QUFFMUIsVUFBTyxlQUFlLEtBQUssWUFBWSxPQUFPLENBQUM7QUFDL0MsVUFBTyxlQUFlLE9BQU8sZUFBZSxTQUFTLEdBQUcsT0FBTzs7QUFFaEUsU0FBTyxTQUFTO1lBQ04sT0FBTyxNQUFNLEtBQUssS0FBSztBQUNqQyxTQUFPLE9BQU87QUFDZCxTQUFPLFNBQVM7QUFFaEIsU0FBTyxPQUFPLE1BQU0sS0FBSyxJQUN4QixRQUFPLGVBQWUsS0FBSyxZQUFZLE9BQU8sQ0FBQztBQUVoRCxTQUFPLFNBQVM7UUFDVjtBQUNOLFNBQU8sT0FBTztBQUNkLFNBQU8sUUFBUSxPQUFPLE1BQU07O0FBRzdCLFFBQU87Ozs7OztBQU9SLFNBQWdCLFVBQVUsVUFBVSxVQUFVO0FBQzdDLEtBQUksU0FBUyxTQUFTLFlBQVksQ0FBQyxTQUFTLEtBQzNDLFFBQU8sV0FBVyxTQUFTLFNBQVMsTUFBTSxHQUFHLFNBQVM7VUFDNUMsU0FBUyxTQUFTLFNBQzVCLFFBQU8sQ0FBQyxTQUFTLE1BQU0sV0FBVyxTQUFTLFNBQVMsTUFBTSxHQUFHLFNBQVMsTUFBTTtVQUNsRSxTQUFTLFNBQVMsV0FBVyxDQUFDLFNBQVMsS0FDakQsUUFBTyxTQUFTLGVBQWUsS0FBSSxNQUFLLFVBQVUsR0FBRyxTQUFTLENBQUM7VUFDckQsU0FBUyxTQUFTLFFBQzVCLFFBQU8sQ0FBQyxTQUFTLE1BQU0sU0FBUyxlQUFlLEtBQUksTUFBSyxVQUFVLEdBQUcsU0FBUyxDQUFDLENBQUM7VUFDdEUsU0FBUyxTQUFTLFlBQVksQ0FBQyxTQUFTLEtBQ2xELFFBQU8sT0FBTyxZQUFZLFNBQVMsZUFBZSxLQUFJLE1BQUssVUFBVSxHQUFHLFNBQVMsQ0FBQyxDQUFDO1VBQ3pFLFNBQVMsU0FBUyxZQUFZLFNBQVMsZ0JBQWdCO0VBQy9ELE1BQU0sZUFBZSxTQUFTLGVBQWUsUUFBUSxLQUFLLFNBQVM7QUFDakUsT0FBSSxLQUFLLFVBQVU7QUFDbkIsT0FBSSxLQUFLO0FBQ1QsVUFBTztLQUNOLEVBQUUsQ0FBQztBQUVOLE9BQUssTUFBTSxPQUFPLGNBQWM7QUFFOUIsT0FEYyxhQUFhLFNBQ2IsRUFBRztHQUVqQixNQUFNLFdBQVcsU0FBUyxlQUFlLFFBQU8sTUFBSyxFQUFFLFNBQVMsSUFBSTtBQUNwRSxZQUFTLGlCQUFpQixTQUFTLGVBQWUsUUFBTyxNQUFLLEVBQUUsU0FBUyxJQUFJO0FBQzdFLFlBQVMsZUFBZSxLQUFLO0lBQzNCLGdCQUFnQixTQUFTLEtBQUksU0FBUTtBQUNuQyxZQUFPLEtBQUs7QUFDWixZQUFPO01BQ1A7SUFDRixNQUFNO0lBQ04sTUFBTTtJQUNQLENBQUM7O0FBRU4sU0FBTyxDQUFDLFNBQVMsTUFBTSxPQUFPLFlBQVksU0FBUyxlQUFlLEtBQUksTUFBSyxVQUFVLEdBQUcsU0FBUyxDQUFDLENBQUMsQ0FBQztZQUMxRixTQUFTLFNBQVMsU0FDNUIsUUFBTyxDQUFDLFNBQVMsTUFBTSxFQUFFLENBQUM7QUFHM0IsT0FBTSxJQUFJLE1BQU0sb0JBQW9COzs7Ozs7O0FBUXJDLFNBQWdCLE1BQU0sT0FBTyxVQUFVO0FBRXJDLFFBQU8sVUFBVSxZQURGLElBQUlBLHFCQUFBQSxZQUFZQyxpQkFBQUEsU0FBUyxLQUFLLE1BQU0sSUFBSSxDQUFDLENBQ3BCLEVBQUUsU0FBUyJ9