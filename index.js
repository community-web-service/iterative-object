/**
 * @fileoverview Exports module:IterativeObject.
 * @copyright Robert Gaines 2020
 * @license Apache-2.0
 * @author Robert Gaines <rob@communitywebservice.com>
 */

"use strict";

/**
 * Structured array containing a name and corresponding value.
 * @typedef {Array} NameValuePair
 * @property {string} 0 Name of value.
 * @property {*} 1 Named value.
 */

/**
 * Array of NameValuePairs
 * @typedef {NameValuePair[]} NameValuePairs
 */

/**
 * Class providing an object with iteration support and array methods.
 * @module {Function} IterativeObject
 * @param {NameValuePairs} nameValuePairs Array of NameValuePairs used to prepopulate the iterativeObject.
 * @future Finish refactoring tests.
 * @future Consider method naming convention.
 * @future Ensure signatures match native Array and Map as closely as possible.
 * @future Convert to ES6.
 * @future Determine if _this.iObjectValues should be replaced with a Map.
 * @future Create aliases of methods that take/produce names and values that take nameValuePairs instead.
 * @future Provide method alias that return arrays, nameValuePairs, and IterativeObjects.
 * @future Ensure that optional parameters and default parameter values are documented correctly.
 * @future Handle methods where their native equivalents handle spread arguments.
 * @future Add additional instance methods from Array, Object, and Map.
 * @future Consider adding generic object methods.
 * @future Consider adding a way to set values, that will add the value if the key/index doesn't exist. This.setPair? Determine if this should push or unshift.
 * @future Future generic set method that takes key and index. (use splice(index, 0))
 * @future Provide a way to push and unshift multiple name/value combinations. (Look at how Map converts a 2D key-value Array)
 * @future Add JSON support
 * @future Add static Array methods.
 * @Future fromEntries and other similar methods.
 */

function IterativeObject(nameValuePairs) {

	// @future Document private properties with jsDoc.
	var _this = {}; // Private scope.

	_this.iObjectNameArray = [];
	_this.iObjectValues = {};

	/**
	 * Get value at index.
	 * @method getByIndex
	 * @param {number} iObjectIndex Index of value.
	 * @returns {*} Value stored at index.
	 */

	this.getByIndex = function getByIndex(iObjectIndex) {
		var iObjectName = this.nameOfIndex(iObjectIndex);
		var iObjectValue = this.getByName(iObjectName);

		return iObjectValue;
	};

	/**
	 * Get value by name.
	 * @method getByName
	 * @param {string} iObjectName Name of value.
	 * @returns {*} Value stored at index.
	 */

	this.getByName = function getByName(iObjectName) {
		var iObjectValue = _this.iObjectValues[iObjectName];

		return iObjectValue;
	};

	/**
	 * Remove all elements.
	 * @method clear
	 */

	this.clear = function clear() {
		_this.iObjectNameArray = [];
		_this.iObjectValues = {};
	};

	/**
	 * Get index of named value.
	 * @method indexOfName
	 * @param {string} iObjectName Name of value.
	 * @returns {number} Index of named value or -1 if not found.
	 */

	this.indexOfName = function indexOfName(iObjectName) {
		var iObjectIndex = _this.iObjectNameArray.indexOf(iObjectName);

		return iObjectIndex;
	};

	/**
	 * Get name of value at index.
	 * @method nameOfIndex
	 * @param {number} iObjectIndex Index of value.
	 * @returns {string} Name of value at index or undefined if not found.
	 */

	this.nameOfIndex = function nameOfIndex(iObjectIndex) {
		var iObjectName = _this.iObjectNameArray[iObjectIndex];

		return iObjectName;
	};

	/**
	 * Returns the first index at which the given value can be found in the iteration sequence.
	 * @method indexOfValue
	 * @param {*} iObjectValue Value to locate.
	 * @returns {*} First index at which the given value can be found in the iteration sequence.
	 */

	this.indexOfValue = function indexOfValue(iObjectValue) {
		var i = 0;
		var iObjectLength = _this.iObjectNameArray.length;

		var isEqual = function (a, b) {
			if (a === b) {
				return true; // Handles equality for primitives (e.g., numbers, strings) and reference equality for objects/arrays
			}
			
			// Check if both values are non-null objects or arrays before comparing their serialized JSON representations
			if (typeof a === "object" && typeof b === "object" && a !== null && b !== null) {
				return JSON.stringify(a) === JSON.stringify(b); // Compares object and array structures by their serialized JSON representations
			}
			
			return false; // Returns false if values are neither strictly equal nor deeply equal
		};

		for (i = 0; i < iObjectLength; i++) {
			var storedValue = this.getByIndex(i);

			// Check if the stored value matches the input value using the isEqual function
			if (isEqual(storedValue, iObjectValue)) {
				return i; // Return the index if a match is found
			}
		}

		return -1; // Return -1 if the value is not found
	};


	/**
	 * Returns the name of the first value in the iteration sequence to match the given value.
	 * @method nameOfValue
	 * @param {*} iObjectValue Value to locate.
	 * @returns {*} Name of the first value in the iteration sequence to match the given value.
	 */

	this.nameOfValue = function nameOfValue(iObjectValue) {
		var iObjectIndex = this.indexOfValue(iObjectValue);
		var iObjectName = this.nameOfIndex(iObjectIndex);

		return iObjectName;
	};

	/**
	 * Set value at index.
	 * @param {number} iObjectIndex Index of value.
	 * @method setByIndex
	 * @param {*} iObjectValue Value at index.
	 */

	this.setByIndex = function setByIndex(iObjectIndex, iObjectValue) {
		var iObjectName = _this.iObjectNameArray[iObjectIndex];

		if (typeof iObjectName === "undefined") {
			throw new ReferenceError("Index not Found.");
		}

		this.setByName(iObjectName, iObjectValue);
	};

	/**
	 * Set value by name.
	 * @method setByName
	 * @param {string} iObjectName Name of value.
	 * @param {*} iObjectValue Named value.
	 */

	this.setByName = function setByName(iObjectName, iObjectValue) {
		var iObjectIndex = this.indexOfName(iObjectName);

		if (iObjectIndex === -1) {
			throw new ReferenceError("Name not Found.");
		}

		_this.iObjectValues[iObjectName] = iObjectValue;
	};

	/**
	 * Get number of stored elements.
	 * @method getLength
	 * @returns {number} Number of stored elements.
	 */

	this.getLength = function getLength() {
		var iObjectLength = _this.iObjectNameArray.length;

		return iObjectLength;
	};

	/**
	 * Get stored values as array.
	 * @method getAsArray
	 * @returns {Array} Array of stored values.
	 */

	this.getAsArray = function getAsArray() {
		var iObjectArrayLength = this.getLength();
		var iObjectArray = [];
		var iObjectValue;
		var i;

		for (i = 0; i < iObjectArrayLength; i++) {
			iObjectValue = this.getByIndex(i);
			iObjectArray.push(iObjectValue);
		}

		return iObjectArray;
	};

	/**
	 * Get stored elements as object.
	 * @method getAsObject
	 * @returns {Object} Object containing stored elements.
	 */

	this.getAsObject = function getAsObject() {
		var iObjectArrayLength = this.getLength();
		var iObjectObject = {};
		var iObjectName;
		var iObjectValue;
		var i;

		for (i = 0; i < iObjectArrayLength; i++) {
			iObjectName = this.nameOfIndex(i);
			iObjectValue = this.getByName(iObjectName);
			iObjectObject[iObjectName] = iObjectValue;
		}

		return iObjectObject;
	};

	/**
	 * Get stored elements as NameValuePairs.
	 * @method getAsNameValuePairs
	 * @returns {NameValuePairs} NameValuePairs containing stored elements.
	 */

	this.getAsNameValuePairs = function getAsNameValuePairs() {
		var iObjectArrayLength = this.getLength();
		var iObjectArray = [];
		var iObjectName;
		var iObjectValue;
		var nameValuePair;
		var i;

		for (i = 0; i < iObjectArrayLength; i++) {
			iObjectName = this.nameOfIndex(i);
			iObjectValue = this.getByName(iObjectName);
			nameValuePair = [iObjectName, iObjectValue];
			iObjectArray.push(nameValuePair);
		}

		return iObjectArray;
	};

	/**
	 * Add an element to the end of the iteration sequence and return the number of stored elements.
	 * @method push
	 * @param {string} iObjectName Name of element.
	 * @param {*} iObjectValue Value of element.
	 * @returns {number} Number of stored elements.
	 */

	this.push = function push(iObjectName, iObjectValue) {
		var iObjectIndex = _this.iObjectNameArray.indexOf(iObjectName);
		var iObjectArrayLength;

		if (iObjectIndex !== -1) {
			throw new RangeError("Name already exists.");
		}

		_this.iObjectNameArray.push(iObjectName);
		_this.iObjectValues[iObjectName] = iObjectValue;

		iObjectArrayLength = this.getLength();

		return iObjectArrayLength;
	};

	/**
	 * Removes the last element from the iteration sequence and returns the element's value.
	 * @method pop
	 * @returns {*} Removed element's value or undefined if the iterativeObject was empty.
	 */

	this.pop = function pop() {
		var iObjectArrayLength = this.getLength();
		var iObjectName;
		var iObjectValue;

		if (iObjectArrayLength === 0) {
			return undefined;
		}

		iObjectName = _this.iObjectNameArray.pop();

		iObjectValue = this.getByName(iObjectName);

		delete _this.iObjectValues[iObjectName];

		return iObjectValue;
	};

	/**
	 * Removes the first element from the iteration sequence and returns the element's value.
	 * @method shift
	 * @returns {*} Removed element's value or undefined if the iterativeObject was empty.
	 */

	this.shift = function shift() {
		var iObjectName = _this.iObjectNameArray.shift();
		var iObjectValue;

		iObjectValue = this.getByName(iObjectName);

		delete _this.iObjectValues[iObjectName];

		return iObjectValue;
	};

	/**
	 * Add an element to the start of the iteration sequence and return the number of stored elements.
	 * @method unshift
	 * @param {string} iObjectName Name of element.
	 * @param {*} iObjectValue Value of element.
	 * @returns {number} Number of stored elements.
	 */

	this.unshift = function unshift(iObjectName, iObjectValue) {
		var iObjectIndex = _this.iObjectNameArray.indexOf(iObjectName);
		var iObjectArrayLength;

		if (iObjectIndex !== -1) {
			throw new RangeError("Name already exists.");
		}

		_this.iObjectNameArray.unshift(iObjectName);
		_this.iObjectValues[iObjectName] = iObjectValue;

		iObjectArrayLength = this.getLength();

		return iObjectArrayLength;
	};

	/**
	 * Returns an excerpt of the iteration sequence as a new iterativeObject.
	 * @method slice
	 * @param {number} [sliceBegin=0] Zero-based index at which to begin extraction.
	 * 		A negative index can be used, indicating an offset from the end of the sequence.
	 * @param {number} [sliceEnd] Zero-based index before which to end extraction.
	 * 		A negative index can be used, indicating an offset from the end of the sequence.
	 * 		Defaults to this.getLength();
	 * @returns {IterativeObject} Array containing the extracted values.
	 */

	this.slice = function slice(sliceBegin, sliceEnd) {
		var slicedIterativeObject = new this.constructor();
		var slicedNames = _this.iObjectNameArray.slice(sliceBegin, sliceEnd);
		var sliceLength = slicedNames.length;
		var iObjectName;
		var iObjectValue;
		var i;

		for (i = 0; i < sliceLength; i++) {
			iObjectName = slicedNames[i];
			iObjectValue = this.getByName(iObjectName);
			slicedIterativeObject.push(iObjectName, iObjectValue);
		}

		return slicedIterativeObject;
	};

	/**
	 * Method changes the contents of the iteration sequence by removing or replacing existing elements and/or adding new elements in place.
	 * @method splice
	 * @param {number} [spliceBegin=0] The index at which to start changing the sequence.
	 * 		If negative, it will begin that many elements from the end of the sequence.
	 * @param {number} [spliceEnd] An integer indicating the number of elements in the sequence to remove from start.
	 * 		A negative index can be used, indicating an offset from the end of the sequence.
	 * 		Defaults to this.getLength();
	 * @param {array}  [spliceNames] The element names to add to the sequence, beginning from spliceBegin.
	 * 		If you do not specify any elements, splice() will only remove elements from the iterativeObject.
	 * @param {array}  [splicevalues] The element values to add to the sequence, beginning from spliceBegin.
	 * 		Values must be ordered to match spliceNames.
	 * @returns {IterativeObject} An IterativeObject containing the deleted elements.
	 */

	this.splice = function splice(spliceBegin, spliceEnd, spliceNames, splicevalues) {
		var spliceNamesLength;
		var spliceName;
		var iObjectIndex;
		var splicedIterativeObject;
		var spliceArguments;
		var splicedNames;
		var splicedNamesLength;
		var i;
		var iObjectName;
		var iObjectValue;

		spliceNames = typeof spliceNames === "undefined" ? [] : spliceNames;
		spliceEnd = typeof spliceEnd === "undefined" ? 0 : spliceEnd;

		spliceNamesLength = spliceNames.length;

		for (i = 0; i < spliceNamesLength; i++) {
			spliceName = spliceNames[i];
			iObjectIndex = _this.iObjectNameArray.indexOf(spliceName);

			if (iObjectIndex === -1) {
				continue;
			}

			if (iObjectIndex < spliceBegin || iObjectIndex > spliceEnd) {
				throw new RangeError("Name already exists.");
			}
		}

		spliceArguments = [spliceBegin, spliceEnd];
		spliceArguments = spliceArguments.concat(spliceNames);

		splicedNames = Array.prototype.splice.apply(_this.iObjectNameArray, spliceArguments);

		splicedNamesLength = splicedNames.length;

		splicedIterativeObject = new this.constructor();

		for (i = 0; i < splicedNamesLength; i++) {
			iObjectName = splicedNames[i];
			iObjectValue = this.getByName(iObjectName);
			splicedIterativeObject.push(iObjectName, iObjectValue);
			delete _this.iObjectValues[iObjectName];
		}

		for (i = 0; i < spliceNamesLength; i++) {
			iObjectName = spliceNames[i];
			iObjectValue = splicevalues[i];
			_this.iObjectValues[iObjectName] = iObjectValue;
		}

		return splicedIterativeObject;
	};

	/**
	 * Callback for IterativeObject.forEach.
	 * @callback forEachCb
	 * @param {*} iObjectValue The value of the current element being processed, sourced from a clone of the IterativeObject.
	 *		If the element is updated, its updated value will be provided.
	 *		If the element is removed, its original value will be provided.
	 * @param {number} iObjectIndex Index of the current value.
	 * @param {IterativeObject} iterativeObject The IterativeObject being iterated over.
	 * @param {string} iObjectName Name of the current value.
	 *		If the element is updated, its updated name will be provided.
	 *		If the element is removed, its original name will be provided.
	 */

	/**
	 * Perform function on each stored value according to iteration sequence.
	 * @method forEach
	 * @param {forEachCb} callbackFn The function to execute on each stored value.
	 * @param {object} [thisArg] A value to use as this when executing callbackFn.
	 *		If not provided, undefined will be used as the this value.
	 * @future Refactor this method.
	 */

	this.forEach = function forEach(callbackFn, thisArg) {
		var iObjectNames = this.getNames();
		var iObjectValues = this.getAsObject();
		var iObjectLength = _this.iObjectNameArray.length;
		var iObjectIndex;
		var iObjectName;
		var typeofIObjectName;
		var iObjectValue;

		callbackFn = callbackFn.bind(thisArg);

		for (iObjectIndex = 0; iObjectIndex < iObjectLength; iObjectIndex++) {
			iObjectName = this.nameOfIndex(iObjectIndex);
			typeofIObjectName = typeof iObjectName;

			// Duplicate behavior of Array.forEach, which uses the original value if the value has been unset during execution.
			if (typeofIObjectName === "undefined") {
				iObjectName = iObjectNames[iObjectIndex];
				iObjectValue = iObjectValues[iObjectName];
			} else {
				iObjectValue = this.getByName(iObjectName);
			}

			callbackFn(iObjectValue, iObjectIndex, this, iObjectName);
		}
	};

	/**
	 * Remove element by index.
	 * @method deleteByIndex
	 * @param {number} iObjectIndex Index of element.
	 * @returns {boolean} True if the element was removed. False if the element was not found.
	 */

	this.deleteByIndex = function deleteByIndex(iObjectIndex) {
		var iObjectLength = this.getLength();
		var deletedName;
		var iObjectName;

		if (iObjectIndex < 0 || iObjectIndex >= iObjectLength) {
			return false;
		}

		deletedName = _this.iObjectNameArray.splice(iObjectIndex, 1);
		
		iObjectName = deletedName[0];
		
		delete _this.iObjectValues[iObjectName];

		return true;
	};

	/**
	 * Remove element by name.
	 * @method deleteByName
	 * @param {string} iObjectName Name of element.
	 * @returns {boolean} True if the element was removed. False if the element was not found.
	 */

	this.deleteByName = function deleteByName(iObjectName) {
		var nameIndex = this.indexOfName(iObjectName);
		var returnValue;

		if (nameIndex === -1) {
			return false;
		}

		returnValue = this.deleteByIndex(nameIndex);

		return returnValue;
	};

	/**
	 * Returns a boolean indicating whether the iterativeObject has the specified index.
	 * @method hasIndex
	 * @param {number} iObjectIndex Index of element.
	 * @returns {boolean} Returns true if the iterativeObject has the specified index; false otherwise.
	 */

	this.hasIndex = function hasIndex(iObjectIndex) {
		var iObjectLength = this.getLength();

		if (iObjectIndex < 0 || iObjectIndex >= iObjectLength) {
			return false;
		}

		return true;
	};

	/**
	 * Returns a boolean indicating whether the iterativeObject has the named value.
	 * @method hasName
	 * @param {string} iObjectName Name of element.
	 * @returns {boolean} Returns true if the iterativeObject has the named element; false otherwise.
	 */

	this.hasName = function hasName(iObjectName) {
		var nameIndex = this.indexOfName(iObjectName);

		if (nameIndex === -1) {
			return false;
		}

		return true;
	};

	/**
	 * Returns an array of the iterativeObject element names, iterated in the same order that a normal loop would.
	 * @method getNames
	 * @returns {array} An array of strings that represent all the iterativeObject element names.
	 */

	this.getNames = function getNames() {
		var iObjectNameArray = _this.iObjectNameArray;

		// Break direct reference, but leave element references. Element references are irrelevent here and removing them is less effecient.
		var iObjectNames = iObjectNameArray.slice();

		return iObjectNames;
	};

	/**
	 * Merge two iterativeObjects. This method does not change the existing iterativeObjects, but instead returns a new IterativeObject.
	 * @method concatIterativeObject
	 * @param {IterativeObject} [valueN] IterativeObject to concatenate into a new iterativeObject.
	 * 		If all valueN parameters are omitted, concat returns a shallow copy of the existing iterativeObject on which it is called.
	 * @returns {IterativeObject} A new IterativeObject instance.
	 */

	this.concatIterativeObject = function concatIterativeObject(valueN) {
		var clonedIterativeObject = this.slice();
		var valueNLength = valueN.getLength();
		var iObjectName;
		var iObjectValue;
		var i;

		for (i = 0; i < valueNLength; i++) {
			iObjectName = valueN.nameOfIndex(i);
			iObjectValue = valueN.getByName(iObjectName);
			clonedIterativeObject.push(iObjectName, iObjectValue);
		}

		return clonedIterativeObject;
	};

	/**
	 * Callback for IterativeObject.every.
	 * @callback everyCb
	 * @param {*} iObjectValue Value of current element.
	 * @param {number} iObjectIndex Index of current element.
	 * @param {IterativeObject} iterativeObject The IterativeObject being iterated.
	 * @param {string} iObjectName Name of current element.
	 */

	/**
	 * Tests whether all elements in the iterativeObject pass the test implemented by the provided function.
	 * @method every
	 * @param {everyCb} callbackFn Function to execute on each stored element.
	 * @param {object} [thisArg] A value to use as this when executing callbackFn.
	 *		If not provided, undefined will be used as the this value.
	 * @returns {boolean} True if the callbackFn function returns a truthy value for every element. Otherwise, false.
	 */

	this.every = function every(callbackFn, thisArg) {
		var iObjectArrayLength = this.getLength();
		var iObjectIndex;
		var iObjectName;
		var iObjectValue;
		var cbReturnValue;

		callbackFn = callbackFn.bind(thisArg);

		for (iObjectIndex = 0; iObjectIndex < iObjectArrayLength; iObjectIndex++) {
			iObjectName = this.nameOfIndex(iObjectIndex);
			iObjectValue = this.getByName(iObjectName);
			cbReturnValue = callbackFn(iObjectValue, iObjectIndex, this, iObjectName);

			if (cbReturnValue === false) {
				return false;
			}
		}

		return true;
	};

	/**
	 * Add named values to the end of the iteration sequence and return the number of stored values.
	 * @method pushNameValuePairs
	 * @private
	 * @param {NameValuePairs} nameValuePairs Array of NameValuePairs
	 * @returns {number} Number of stored elements.
	 * @future Consider making this a public method.
	 */

	_this.pushNameValuePairs = function pushNameValuePairs(nameValuePairs) {
		var nameValuePairsLength = nameValuePairs.length;
		var i;
		var nameValuePair;
		var iObjectName;
		var iObjectValue;
		var iObjectLength;

		for (i = 0; i < nameValuePairsLength; i++) {
			nameValuePair = nameValuePairs[i];
			iObjectName = nameValuePair[0];
			iObjectValue = nameValuePair[1];
			this.push(iObjectName, iObjectValue);
		}

		iObjectLength = this.getLength();

		return iObjectLength;
	}.bind(this);


	/**
	 * Callback for IterativeObject.filter.
	 * @callback filterCb
	 * @param {*} iObjectValue Value of current element.
	 * @param {number} iObjectIndex Index of current element.
	 * @param {IterativeObject} iterativeObject The IterativeObject being iterated.
	 * @param {string} iObjectName Name of current element.
	 */

	/**
	 * Creates a shallow copy of the iterativeObject, filtered down to elements that pass the test implemented by the provided function.
	 * @method filter
	 * @param {filterCb} callbackFn Function to execute on each stored value. Return a value that coerces to true to keep the element, or to false otherwise.
	 * @param {object} [thisArg] A value to use as this when executing callbackFn.
	 *		If not provided, undefined will be used as the this value.
	 * @returns {IterativeObject} A shallow copy of a portion of the iterativeObject, filtered down to just the elements from the iterativeObject that pass the test implemented by the provided function. If no elements pass the test, an empty iterativeObject will be returned.
	 */

	this.filter = function filter(callbackFn, thisArg) {
		var iObjectArrayLength = this.getLength();
		var i;
		var iObjectName;
		var iObjectValue;
		var cbReturnValue;
		var filteredIterativeObject = new this.constructor();

		callbackFn = callbackFn.bind(thisArg);

		for (i = 0; i < iObjectArrayLength; i++) {
			iObjectName = this.nameOfIndex(i);
			iObjectValue = this.getByName(iObjectName);
			cbReturnValue = callbackFn(iObjectValue, i, this, iObjectName);

			if (cbReturnValue === true) {
				filteredIterativeObject.push(iObjectName, iObjectValue);
			}
		}

		return filteredIterativeObject;
	};

	/**
	 * Creates and returns a new string by concatenating all stored values, separated by commas or a specified separator string.
	 * @method join
	 * @param {string} [separator] Specifies a string to separate each pair of adjacent elements of the iterativeObject. The separator is converted to a string if necessary. If omitted, the iterativeObject elements are separated with a comma (","). If separator is an empty string, all elements are joined without any characters in between them.
	 * @returns {string} A string with all stored values joined. If there are no stored values, an empty string is returned.
	 */

	this.join = function join(separator) {
		var iObjectArray = this.getAsArray();
		var joinedIObject = iObjectArray.join(separator);

		return joinedIObject;
	};

	/**
	 * Returns the last index at which a given value can be found, or -1 if it is not present. Values are searched backwards, starting at fromIndex.
	 * @method lastIndexOf
	 * @param {*} searchElement Value to locate in the iterativeObject.
	 * @param {number} [fromIndex] The position at which to start searching backwards. Defaults to length minus one, causing all values to be searched. A fromIndex value greater than or equal to length also causes the whole iterativeObject to be searched. A fromIndex value greater than 0 is taken as the offset from the beginning. A fromIndex value less than 0 is taken as the offset from the end.
	 * @returns {number} The last index of the value in the iterativeObject; -1 if not found.
	 */

	this.lastIndexOf = function lastIndexOf(searchElement, fromIndex) {
		var iObjectArray = this.getAsArray();
		
		// If 'fromIndex' is undefined, call lastIndexOf without it. This is necessary because passing "undefined" explicitly may not trigger the default behavior
		if (typeof fromIndex === "undefined") {
			return iObjectArray.lastIndexOf(searchElement);
		}

		return iObjectArray.lastIndexOf(searchElement, fromIndex);
	};

	/**
	 * Callback for IterativeObject.map.
	 * @callback mapCb
	 * @param {*} iObjectValue Value of current element.
	 * @param {number} iObjectIndex Index of current element.
	 * @param {IterativeObject} iterativeObject The IterativeObject being iterated.
	 * @param {string} iObjectName Name of current element.
	 */

	/**
	 * Creates a new IterativeObject populated with the results of calling a provided function on every element in the calling IterativeObject.
	 * @method map
	 * @param {mapCb} callbackFn Function to execute on each stored element.
	 * @param {object} [thisArg] A value to use as this when executing callbackFn.
	 *		If not provided, undefined will be used as the this value.
	 * @returns {IterativeObject} A new IterativeObject with each element being the result of the callback function.
	 * @future Refactor this method.
	 */

	this.map = function map(callbackFn, thisArg) {
		var iObjectArrayLength = this.getLength();
		var i;
		var iObjectName;
		var iObjectValue;
		var cbReturnValue;
		var mappedIterativeObject = new this.constructor();

		callbackFn = callbackFn.bind(thisArg);

		for (i = 0; i < iObjectArrayLength; i++) {
			iObjectName = this.nameOfIndex(i);
			iObjectValue = this.getByName(iObjectName);
			cbReturnValue = callbackFn(iObjectValue, i, this, iObjectName);

			mappedIterativeObject.push(iObjectName, cbReturnValue);
		}

		return mappedIterativeObject;
	};

	/**
	 * Callback for IterativeObject.reduce.
	 * @callback reduceCb
	 * @param {*} previousValue The value resulting from the previous call to callbackFn. On first call, initialValue if specified, otherwise the value of index 0.
	 * @param {*} currentValue The value of the current element. On first call, the value of index 0 if an initialValue was specified, otherwise the value of index 1.
	 * @param {number} currentIndex Index of current element.
	 * @param {IterativeObject} iterativeObject The IterativeObject being iterated.
	 */

	/**
	 * Executes a user-supplied "reducer" callback function on each element of the iterativeObject, in order, passing in the return value from the calculation on the preceding element. The final result of running the reducer across all elements is a single value. The first time that the callback is run there is no "return value of the previous calculation". If supplied, an initial value may be used in its place. Otherwise the iterativeObject element at index 0 is used as the initial value and iteration starts from the next element (index 1 instead of index 0).
	 * @method reduce
	 * @param {reduceCb} callbackFn "Reducer" function.
	 * @param {number} [initialValue] A value to which previousValue is initialized the first time the callback is called. If initialValue is specified, that also causes currentValue to be initialized to the first value in the iterativeObject. If initialValue is not specified, previousValue is initialized to the first value in the iterativeObject, and currentValue is initialized to the second value in the iterativeObject.
	 * @returns {*} The value that results from running the "reducer" callback function to completion over the entire iterativeObject.
	 * @future pass name to callback.
	 */

	this.reduce = function reduce(callbackFn, initialValue) {
		var iObjectArray = this.getAsArray();

		if (iObjectArray.length === 0 && typeof initialValue === "undefined") {
			throw new TypeError("Reduce of empty array with no initial value");
		}

		return iObjectArray.reduce(callbackFn, initialValue);
	};

	/**
	 * Callback for IterativeObject.reduceRight.
	 * @callback reduceRightCb
	 * @param {*} accumulator The value previously returned in the last invocation of the callback, or initialValue, if supplied.
	 * @param {*} currentValue The current element's value.
	 * @param {number} index The index of the current element.
	 * @param {IterativeObject} iterativeObject The IterativeObject being iterated.
	 */

	/**
	 * Applies a function against an accumulator and each value of the iterativeObject (from right-to-left) to reduce it to a single value.
	 * @method reduceRight
	 * @param {reduceRightCb} callbackFn Function to execute on each value in the iterativeObject.
	 * @param {number} [initialValue] Value to use as accumulator to the first call of the callbackFn. If no initial value is supplied, the last element in the iterativeObject will be used and skipped. Calling reduce or reduceRight on an empty iterativeObject without an initial value creates a TypeError.
	 * @returns {*} The value that results from the reduction.
	 * @future pass name to callback.
	 */

	this.reduceRight = function reduceRight(callbackFn, initialValue) {
		var iObjectArray = this.getAsArray();

		if (iObjectArray.length === 0 && arguments.length < 2) {
			throw new TypeError("Reduce of empty array with no initial value");
		}

		return iObjectArray.reduceRight(callbackFn, initialValue);
	};

	/**
	 * Reverses the iteration order in place and returns this iterativeObject.
	 * @method reverse
	 * @returns {Object} Reference to this iterativeObject.
	 */

	this.reverse = function reverse() {
		var nameValuePairs = this.getAsNameValuePairs();
		var reversedNameValuePairs = nameValuePairs.reverse();

		this.clear();
		_this.pushNameValuePairs(reversedNameValuePairs);

		return this;
	};

	/**
	 * Callback for IterativeObject.some.
	 * @callback someCb
	 * @param {*} iObjectValue Value of current element.
	 * @param {number} iObjectIndex Index of current element.
	 * @param {IterativeObject} iterativeObject The IterativeObject being iterated.
	 * @param {string} iObjectName Name of current element.
	 */

	/**
	 * Tests whether at least one element in the iterativeObject passes the test implemented by the provided function. It returns true if, in the iterativeObject, it finds an element for which the provided function returns true; otherwise it returns false. It doesn't modify the iterativeObject.
	 * @method some
	 * @param {someCb} callbackFn Function to test each element.
	 * @param {object} [thisArg] A value to use as this when executing callbackFn.
	 *		If not provided, undefined will be used as the this value.
	 * @returns {boolean} True if the callback function returns a truthy value for at least one element in the iterativeObject. Otherwise, false.
	 */

	this.some = function some(callbackFn, thisArg) {
		var iObjectArrayLength = this.getLength();
		var i;
		var iObjectName;
		var iObjectValue;
		var cbReturnValue;

		callbackFn = callbackFn.bind(thisArg);

		for (i = 0; i < iObjectArrayLength; i++) {
			iObjectName = this.nameOfIndex(i);
			iObjectValue = this.getByName(iObjectName);
			cbReturnValue = callbackFn(iObjectValue, i, this, iObjectName);

			if (cbReturnValue === true) {
				return true;
			}
		}

		return false;
	};

	/**
	 * Callback for IterativeObject.sort.
	 * @callback sortCb
	 * @param {number} aValue First element's value for comparison.
	 * @param {number} bValue Second element's value for comparison.
	 * @param {number} aName First element's name for comparison.
	 * @param {number} bName Second element's name for comparison.
	 */

	/**
	 * Sorts the elements of an iterativeObject in place and returns the reference to the iterativeObject, now sorted. The default sort order is ascending, built upon converting the element values into strings, then comparing their sequences of UTF-16 code units values.
	 * @method sort
	 * @param {sortCb} callbackFn Specifies a function that defines the sort order. If omitted, the iterativeObject values are converted to strings, then sorted according to each character's Unicode code point value. If compareFn is supplied, all non-undefined elements are sorted according to the return value of the compare function (all undefined elements are sorted to the end of the iterativeObject, with no call to compareFn).
	 * @returns {Object} Reference to this iterativeObject.
	 */

this.sort = function sort(compareFn) {
    // Get current name-value pairs
    const nameValuePairs = this.getAsNameValuePairs();

    // Sort name-value pairs using the provided compareFn
    const sortedPairs = nameValuePairs.sort(([aName, aValue], [bName, bValue]) => {
        return compareFn ? compareFn(aValue, bValue, aName, bName) : String(aValue).localeCompare(String(bValue));
    });

    // Clear and rebuild internal structures
    this.clear();
    sortedPairs.forEach(([name, value]) => this.push(name, value));

    return this;
};


	/**
	 * Returns a string representing the values of the iterativeObject. The values are converted to Strings using their toLocaleString methods and these Strings are separated by a locale-specific string.
	 * @method toLocaleString
	 * @returns {String} A string representing the elements of the iterativeObject.
	 */

	this.toLocaleString = function toLocaleString(locales, options) {
		var iObjectArray = this.getAsArray();
		var iObjectString = iObjectArray.toLocaleString(locales, options);

		return iObjectString;
	};

	/**
	 * Returns a string representing the iterativeObject values.
	 * @method toString
	 * @param {String} locales A string with a BCP 47 language tag, or an array of such strings.
	 * @param {Object} options Options object passed to the toLocaleString method of each value.
	 * @returns {String} A string representing the iterativeObject values.
	 */

	this.toString = function toString() {
		var iObjectArray = this.getAsArray();
		var iObjectString = iObjectArray.toString();

		return iObjectString;
	};

	/**
	 * IterativeObject constructor.
	 * @method constructor
	 * @private
	 * @param {NameValuePairs} nameValuePairs Array of NameValuePairs
	 */

	_this.constructor = function constructor(nameValuePairs) {
		if (Array.isArray(nameValuePairs)) {
			_this.pushNameValuePairs(nameValuePairs);
		}
	}.bind(this);

	_this.constructor(nameValuePairs);
}

module.exports = IterativeObject;
