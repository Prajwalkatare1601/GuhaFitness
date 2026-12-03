"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "vendor-chunks/motion-dom";
exports.ids = ["vendor-chunks/motion-dom"];
exports.modules = {

/***/ "(ssr)/./node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs":
/*!********************************************************************************!*\
  !*** ./node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   resolveTransition: () => (/* binding */ resolveTransition)\n/* harmony export */ });\n/**\r\n * If `transition` has `inherit: true`, shallow-merge it with\r\n * `parentTransition` (child keys win) and strip the `inherit` key.\r\n * Otherwise return `transition` unchanged.\r\n */\r\nfunction resolveTransition(transition, parentTransition) {\r\n    if (transition?.inherit && parentTransition) {\r\n        const { inherit: _, ...rest } = transition;\r\n        return { ...parentTransition, ...rest };\r\n    }\r\n    return transition;\r\n}\r\n\r\n\r\n//# sourceMappingURL=resolve-transition.mjs.map\r\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9ub2RlX21vZHVsZXMvbW90aW9uLWRvbS9kaXN0L2VzL2FuaW1hdGlvbi91dGlscy9yZXNvbHZlLXRyYW5zaXRpb24ubWpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGdCQUFnQixzQkFBc0I7QUFDdEMsaUJBQWlCO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBO0FBQzZCO0FBQzdCIiwic291cmNlcyI6WyJDOlxcVXNlcnNcXERlbGxcXGd1aGFcXEd1aGFGaXRuZXNzXFxub2RlX21vZHVsZXNcXG1vdGlvbi1kb21cXGRpc3RcXGVzXFxhbmltYXRpb25cXHV0aWxzXFxyZXNvbHZlLXRyYW5zaXRpb24ubWpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qKlxyXG4gKiBJZiBgdHJhbnNpdGlvbmAgaGFzIGBpbmhlcml0OiB0cnVlYCwgc2hhbGxvdy1tZXJnZSBpdCB3aXRoXHJcbiAqIGBwYXJlbnRUcmFuc2l0aW9uYCAoY2hpbGQga2V5cyB3aW4pIGFuZCBzdHJpcCB0aGUgYGluaGVyaXRgIGtleS5cclxuICogT3RoZXJ3aXNlIHJldHVybiBgdHJhbnNpdGlvbmAgdW5jaGFuZ2VkLlxyXG4gKi9cclxuZnVuY3Rpb24gcmVzb2x2ZVRyYW5zaXRpb24odHJhbnNpdGlvbiwgcGFyZW50VHJhbnNpdGlvbikge1xyXG4gICAgaWYgKHRyYW5zaXRpb24/LmluaGVyaXQgJiYgcGFyZW50VHJhbnNpdGlvbikge1xyXG4gICAgICAgIGNvbnN0IHsgaW5oZXJpdDogXywgLi4ucmVzdCB9ID0gdHJhbnNpdGlvbjtcclxuICAgICAgICByZXR1cm4geyAuLi5wYXJlbnRUcmFuc2l0aW9uLCAuLi5yZXN0IH07XHJcbiAgICB9XHJcbiAgICByZXR1cm4gdHJhbnNpdGlvbjtcclxufVxyXG5cclxuZXhwb3J0IHsgcmVzb2x2ZVRyYW5zaXRpb24gfTtcclxuLy8jIHNvdXJjZU1hcHBpbmdVUkw9cmVzb2x2ZS10cmFuc2l0aW9uLm1qcy5tYXBcclxuIl0sIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6WzBdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(ssr)/./node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs\n");

/***/ })

};
;