## Modules

<dl>
<dt><a href="#module_IterativeObject">IterativeObject</a> : <code>function</code></dt>
<dd><p>Class providing an object with iteration support and array methods.</p>
</dd>
</dl>

## Typedefs

<dl>
<dt><a href="#NameValuePair">NameValuePair</a> : <code>Array</code></dt>
<dd><p>Structured array containing a name and corresponding value.</p>
</dd>
<dt><a href="#NameValuePairs">NameValuePairs</a> : <code><a href="#NameValuePair">Array.&lt;NameValuePair&gt;</a></code></dt>
<dd><p>Array of NameValuePairs</p>
</dd>
</dl>

<a name="module_IterativeObject"></a>

## IterativeObject : <code>function</code>
Class providing an object with iteration support and array methods.

**Future**: Finish refactoring tests.  
**Future**: Consider method naming convention.  
**Future**: Ensure signatures match native Array and Map as closely as possible.  
**Future**: Convert to ES6.  
**Future**: Determine if _this.iObjectValues should be replaced with a Map.  
**Future**: Create aliases of methods that take/produce names and values that take nameValuePairs instead.  
**Future**: Provide method alias that return arrays, nameValuePairs, and IterativeObjects.  
**Future**: Ensure that optional parameters and default parameter values are documented correctly.  
**Future**: Handle methods where their native equivalents handle spread arguments.  
**Future**: Add additional instance methods from Array, Object, and Map.  
**Future**: Consider adding generic object methods.  
**Future**: Consider adding a way to set values, that will add the value if the key/index doesn't exist. This.setPair? Determine if this should push or unshift.  
**Future**: Future generic set method that takes key and index. (use splice(index, 0))  
**Future**: Provide a way to push and unshift multiple name/value combinations. (Look at how Map converts a 2D key-value Array)  
**Future**: Add JSON support  
**Future**: Add static Array methods.  
**Future**: fromEntries and other similar methods.  

| Param | Type | Description |
| --- | --- | --- |
| nameValuePairs | [<code>NameValuePairs</code>](#NameValuePairs) | Array of NameValuePairs used to prepopulate the iterativeObject. |


* [IterativeObject](#module_IterativeObject) : <code>function</code>
    * [~getByIndex(iObjectIndex)](#module_IterativeObject..getByIndex) ⇒ <code>\*</code>
    * [~getByName(iObjectName)](#module_IterativeObject..getByName) ⇒ <code>\*</code>
    * [~clear()](#module_IterativeObject..clear)
    * [~indexOfName(iObjectName)](#module_IterativeObject..indexOfName) ⇒ <code>number</code>
    * [~nameOfIndex(iObjectIndex)](#module_IterativeObject..nameOfIndex) ⇒ <code>string</code>
    * [~indexOfValue(iObjectValue)](#module_IterativeObject..indexOfValue) ⇒ <code>\*</code>
    * [~nameOfValue(iObjectValue)](#module_IterativeObject..nameOfValue) ⇒ <code>\*</code>
    * [~setByIndex(iObjectIndex, iObjectValue)](#module_IterativeObject..setByIndex)
    * [~setByName(iObjectName, iObjectValue)](#module_IterativeObject..setByName)
    * [~getLength()](#module_IterativeObject..getLength) ⇒ <code>number</code>
    * [~getAsArray()](#module_IterativeObject..getAsArray) ⇒ <code>Array</code>
    * [~getAsObject()](#module_IterativeObject..getAsObject) ⇒ <code>Object</code>
    * [~getAsNameValuePairs()](#module_IterativeObject..getAsNameValuePairs) ⇒ [<code>NameValuePairs</code>](#NameValuePairs)
    * [~push(iObjectName, iObjectValue)](#module_IterativeObject..push) ⇒ <code>number</code>
    * [~pop()](#module_IterativeObject..pop) ⇒ <code>\*</code>
    * [~shift()](#module_IterativeObject..shift) ⇒ <code>\*</code>
    * [~unshift(iObjectName, iObjectValue)](#module_IterativeObject..unshift) ⇒ <code>number</code>
    * [~slice([sliceBegin], [sliceEnd])](#module_IterativeObject..slice) ⇒ <code>IterativeObject</code>
    * [~splice([spliceBegin], [spliceEnd], [spliceNames], [splicevalues])](#module_IterativeObject..splice) ⇒ <code>IterativeObject</code>
    * [~forEach(callbackFn, [thisArg])](#module_IterativeObject..forEach)
    * [~deleteByIndex(iObjectIndex)](#module_IterativeObject..deleteByIndex) ⇒ <code>boolean</code>
    * [~deleteByName(iObjectName)](#module_IterativeObject..deleteByName) ⇒ <code>boolean</code>
    * [~hasIndex(iObjectIndex)](#module_IterativeObject..hasIndex) ⇒ <code>boolean</code>
    * [~hasName(iObjectName)](#module_IterativeObject..hasName) ⇒ <code>boolean</code>
    * [~getNames()](#module_IterativeObject..getNames) ⇒ <code>array</code>
    * [~concatIterativeObject([valueN])](#module_IterativeObject..concatIterativeObject) ⇒ <code>IterativeObject</code>
    * [~every(callbackFn, [thisArg])](#module_IterativeObject..every) ⇒ <code>boolean</code>
    * [~filter(callbackFn, [thisArg])](#module_IterativeObject..filter) ⇒ <code>IterativeObject</code>
    * [~join([separator])](#module_IterativeObject..join) ⇒ <code>string</code>
    * [~lastIndexOf(searchElement, [fromIndex])](#module_IterativeObject..lastIndexOf) ⇒ <code>number</code>
    * [~map(callbackFn, [thisArg])](#module_IterativeObject..map) ⇒ <code>IterativeObject</code>
    * [~reduce(callbackFn, [initialValue])](#module_IterativeObject..reduce) ⇒ <code>\*</code>
    * [~reduceRight(callbackFn, [initialValue])](#module_IterativeObject..reduceRight) ⇒ <code>\*</code>
    * [~reverse()](#module_IterativeObject..reverse) ⇒ <code>Object</code>
    * [~some(callbackFn, [thisArg])](#module_IterativeObject..some) ⇒ <code>boolean</code>
    * [~sort(callbackFn)](#module_IterativeObject..sort) ⇒ <code>Object</code>
    * [~toLocaleString()](#module_IterativeObject..toLocaleString) ⇒ <code>String</code>
    * [~toString(locales, options)](#module_IterativeObject..toString) ⇒ <code>String</code>
    * [~forEachCb](#module_IterativeObject..forEachCb) : <code>function</code>
    * [~everyCb](#module_IterativeObject..everyCb) : <code>function</code>
    * [~filterCb](#module_IterativeObject..filterCb) : <code>function</code>
    * [~mapCb](#module_IterativeObject..mapCb) : <code>function</code>
    * [~reduceCb](#module_IterativeObject..reduceCb) : <code>function</code>
    * [~reduceRightCb](#module_IterativeObject..reduceRightCb) : <code>function</code>
    * [~someCb](#module_IterativeObject..someCb) : <code>function</code>
    * [~sortCb](#module_IterativeObject..sortCb) : <code>function</code>

<a name="module_IterativeObject..getByIndex"></a>

### IterativeObject~getByIndex(iObjectIndex) ⇒ <code>\*</code>
Get value at index.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>\*</code> - Value stored at index.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectIndex | <code>number</code> | Index of value. |

<a name="module_IterativeObject..getByName"></a>

### IterativeObject~getByName(iObjectName) ⇒ <code>\*</code>
Get value by name.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>\*</code> - Value stored at index.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectName | <code>string</code> | Name of value. |

<a name="module_IterativeObject..clear"></a>

### IterativeObject~clear()
Remove all elements.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
<a name="module_IterativeObject..indexOfName"></a>

### IterativeObject~indexOfName(iObjectName) ⇒ <code>number</code>
Get index of named value.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>number</code> - Index of named value or -1 if not found.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectName | <code>string</code> | Name of value. |

<a name="module_IterativeObject..nameOfIndex"></a>

### IterativeObject~nameOfIndex(iObjectIndex) ⇒ <code>string</code>
Get name of value at index.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>string</code> - Name of value at index or undefined if not found.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectIndex | <code>number</code> | Index of value. |

<a name="module_IterativeObject..indexOfValue"></a>

### IterativeObject~indexOfValue(iObjectValue) ⇒ <code>\*</code>
Returns the first index at which the given value can be found in the iteration sequence.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>\*</code> - First index at which the given value can be found in the iteration sequence.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectValue | <code>\*</code> | Value to locate. |

<a name="module_IterativeObject..nameOfValue"></a>

### IterativeObject~nameOfValue(iObjectValue) ⇒ <code>\*</code>
Returns the name of the first value in the iteration sequence to match the given value.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>\*</code> - Name of the first value in the iteration sequence to match the given value.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectValue | <code>\*</code> | Value to locate. |

<a name="module_IterativeObject..setByIndex"></a>

### IterativeObject~setByIndex(iObjectIndex, iObjectValue)
Set value at index.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  

| Param | Type | Description |
| --- | --- | --- |
| iObjectIndex | <code>number</code> | Index of value. |
| iObjectValue | <code>\*</code> | Value at index. |

<a name="module_IterativeObject..setByName"></a>

### IterativeObject~setByName(iObjectName, iObjectValue)
Set value by name.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  

| Param | Type | Description |
| --- | --- | --- |
| iObjectName | <code>string</code> | Name of value. |
| iObjectValue | <code>\*</code> | Named value. |

<a name="module_IterativeObject..getLength"></a>

### IterativeObject~getLength() ⇒ <code>number</code>
Get number of stored elements.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>number</code> - Number of stored elements.  
<a name="module_IterativeObject..getAsArray"></a>

### IterativeObject~getAsArray() ⇒ <code>Array</code>
Get stored values as array.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>Array</code> - Array of stored values.  
<a name="module_IterativeObject..getAsObject"></a>

### IterativeObject~getAsObject() ⇒ <code>Object</code>
Get stored elements as object.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>Object</code> - Object containing stored elements.  
<a name="module_IterativeObject..getAsNameValuePairs"></a>

### IterativeObject~getAsNameValuePairs() ⇒ [<code>NameValuePairs</code>](#NameValuePairs)
Get stored elements as NameValuePairs.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: [<code>NameValuePairs</code>](#NameValuePairs) - NameValuePairs containing stored elements.  
<a name="module_IterativeObject..push"></a>

### IterativeObject~push(iObjectName, iObjectValue) ⇒ <code>number</code>
Add an element to the end of the iteration sequence and return the number of stored elements.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>number</code> - Number of stored elements.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectName | <code>string</code> | Name of element. |
| iObjectValue | <code>\*</code> | Value of element. |

<a name="module_IterativeObject..pop"></a>

### IterativeObject~pop() ⇒ <code>\*</code>
Removes the last element from the iteration sequence and returns the element's value.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>\*</code> - Removed element's value or undefined if the iterativeObject was empty.  
<a name="module_IterativeObject..shift"></a>

### IterativeObject~shift() ⇒ <code>\*</code>
Removes the first element from the iteration sequence and returns the element's value.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>\*</code> - Removed element's value or undefined if the iterativeObject was empty.  
<a name="module_IterativeObject..unshift"></a>

### IterativeObject~unshift(iObjectName, iObjectValue) ⇒ <code>number</code>
Add an element to the start of the iteration sequence and return the number of stored elements.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>number</code> - Number of stored elements.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectName | <code>string</code> | Name of element. |
| iObjectValue | <code>\*</code> | Value of element. |

<a name="module_IterativeObject..slice"></a>

### IterativeObject~slice([sliceBegin], [sliceEnd]) ⇒ <code>IterativeObject</code>
Returns an excerpt of the iteration sequence as a new iterativeObject.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>IterativeObject</code> - Array containing the extracted values.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [sliceBegin] | <code>number</code> | <code>0</code> | Zero-based index at which to begin extraction. 		A negative index can be used, indicating an offset from the end of the sequence. |
| [sliceEnd] | <code>number</code> |  | Zero-based index before which to end extraction. 		A negative index can be used, indicating an offset from the end of the sequence. 		Defaults to this.getLength(); |

<a name="module_IterativeObject..splice"></a>

### IterativeObject~splice([spliceBegin], [spliceEnd], [spliceNames], [splicevalues]) ⇒ <code>IterativeObject</code>
Method changes the contents of the iteration sequence by removing or replacing existing elements and/or adding new elements in place.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>IterativeObject</code> - An IterativeObject containing the deleted elements.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [spliceBegin] | <code>number</code> | <code>0</code> | The index at which to start changing the sequence. 		If negative, it will begin that many elements from the end of the sequence. |
| [spliceEnd] | <code>number</code> |  | An integer indicating the number of elements in the sequence to remove from start. 		A negative index can be used, indicating an offset from the end of the sequence. 		Defaults to this.getLength(); |
| [spliceNames] | <code>array</code> |  | The element names to add to the sequence, beginning from spliceBegin. 		If you do not specify any elements, splice() will only remove elements from the iterativeObject. |
| [splicevalues] | <code>array</code> |  | The element values to add to the sequence, beginning from spliceBegin. 		Values must be ordered to match spliceNames. |

<a name="module_IterativeObject..forEach"></a>

### IterativeObject~forEach(callbackFn, [thisArg])
Perform function on each stored value according to iteration sequence.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Future**: Refactor this method.  

| Param | Type | Description |
| --- | --- | --- |
| callbackFn | <code>forEachCb</code> | The function to execute on each stored value. |
| [thisArg] | <code>object</code> | A value to use as this when executing callbackFn. 		If not provided, undefined will be used as the this value. |

<a name="module_IterativeObject..deleteByIndex"></a>

### IterativeObject~deleteByIndex(iObjectIndex) ⇒ <code>boolean</code>
Remove element by index.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>boolean</code> - True if the element was removed. False if the element was not found.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectIndex | <code>number</code> | Index of element. |

<a name="module_IterativeObject..deleteByName"></a>

### IterativeObject~deleteByName(iObjectName) ⇒ <code>boolean</code>
Remove element by name.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>boolean</code> - True if the element was removed. False if the element was not found.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectName | <code>string</code> | Name of element. |

<a name="module_IterativeObject..hasIndex"></a>

### IterativeObject~hasIndex(iObjectIndex) ⇒ <code>boolean</code>
Returns a boolean indicating whether the iterativeObject has the specified index.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>boolean</code> - Returns true if the iterativeObject has the specified index; false otherwise.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectIndex | <code>number</code> | Index of element. |

<a name="module_IterativeObject..hasName"></a>

### IterativeObject~hasName(iObjectName) ⇒ <code>boolean</code>
Returns a boolean indicating whether the iterativeObject has the named value.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>boolean</code> - Returns true if the iterativeObject has the named element; false otherwise.  

| Param | Type | Description |
| --- | --- | --- |
| iObjectName | <code>string</code> | Name of element. |

<a name="module_IterativeObject..getNames"></a>

### IterativeObject~getNames() ⇒ <code>array</code>
Returns an array of the iterativeObject element names, iterated in the same order that a normal loop would.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>array</code> - An array of strings that represent all the iterativeObject element names.  
<a name="module_IterativeObject..concatIterativeObject"></a>

### IterativeObject~concatIterativeObject([valueN]) ⇒ <code>IterativeObject</code>
Merge two iterativeObjects. This method does not change the existing iterativeObjects, but instead returns a new IterativeObject.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>IterativeObject</code> - A new IterativeObject instance.  

| Param | Type | Description |
| --- | --- | --- |
| [valueN] | <code>IterativeObject</code> | IterativeObject to concatenate into a new iterativeObject. 		If all valueN parameters are omitted, concat returns a shallow copy of the existing iterativeObject on which it is called. |

<a name="module_IterativeObject..every"></a>

### IterativeObject~every(callbackFn, [thisArg]) ⇒ <code>boolean</code>
Tests whether all elements in the iterativeObject pass the test implemented by the provided function.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>boolean</code> - True if the callbackFn function returns a truthy value for every element. Otherwise, false.  

| Param | Type | Description |
| --- | --- | --- |
| callbackFn | <code>everyCb</code> | Function to execute on each stored element. |
| [thisArg] | <code>object</code> | A value to use as this when executing callbackFn. 		If not provided, undefined will be used as the this value. |

<a name="module_IterativeObject..filter"></a>

### IterativeObject~filter(callbackFn, [thisArg]) ⇒ <code>IterativeObject</code>
Creates a shallow copy of the iterativeObject, filtered down to elements that pass the test implemented by the provided function.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>IterativeObject</code> - A shallow copy of a portion of the iterativeObject, filtered down to just the elements from the iterativeObject that pass the test implemented by the provided function. If no elements pass the test, an empty iterativeObject will be returned.  

| Param | Type | Description |
| --- | --- | --- |
| callbackFn | <code>filterCb</code> | Function to execute on each stored value. Return a value that coerces to true to keep the element, or to false otherwise. |
| [thisArg] | <code>object</code> | A value to use as this when executing callbackFn. 		If not provided, undefined will be used as the this value. |

<a name="module_IterativeObject..join"></a>

### IterativeObject~join([separator]) ⇒ <code>string</code>
Creates and returns a new string by concatenating all stored values, separated by commas or a specified separator string.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>string</code> - A string with all stored values joined. If there are no stored values, an empty string is returned.  

| Param | Type | Description |
| --- | --- | --- |
| [separator] | <code>string</code> | Specifies a string to separate each pair of adjacent elements of the iterativeObject. The separator is converted to a string if necessary. If omitted, the iterativeObject elements are separated with a comma (","). If separator is an empty string, all elements are joined without any characters in between them. |

<a name="module_IterativeObject..lastIndexOf"></a>

### IterativeObject~lastIndexOf(searchElement, [fromIndex]) ⇒ <code>number</code>
Returns the last index at which a given value can be found, or -1 if it is not present. Values are searched backwards, starting at fromIndex.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>number</code> - The last index of the value in the iterativeObject; -1 if not found.  

| Param | Type | Description |
| --- | --- | --- |
| searchElement | <code>\*</code> | Value to locate in the iterativeObject. |
| [fromIndex] | <code>number</code> | The position at which to start searching backwards. Defaults to length minus one, causing all values to be searched. A fromIndex value greater than or equal to length also causes the whole iterativeObject to be searched. A fromIndex value greater than 0 is taken as the offset from the beginning. A fromIndex value less than 0 is taken as the offset from the end. |

<a name="module_IterativeObject..map"></a>

### IterativeObject~map(callbackFn, [thisArg]) ⇒ <code>IterativeObject</code>
Creates a new IterativeObject populated with the results of calling a provided function on every element in the calling IterativeObject.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>IterativeObject</code> - A new IterativeObject with each element being the result of the callback function.  
**Future**: Refactor this method.  

| Param | Type | Description |
| --- | --- | --- |
| callbackFn | <code>mapCb</code> | Function to execute on each stored element. |
| [thisArg] | <code>object</code> | A value to use as this when executing callbackFn. 		If not provided, undefined will be used as the this value. |

<a name="module_IterativeObject..reduce"></a>

### IterativeObject~reduce(callbackFn, [initialValue]) ⇒ <code>\*</code>
Executes a user-supplied "reducer" callback function on each element of the iterativeObject, in order, passing in the return value from the calculation on the preceding element. The final result of running the reducer across all elements is a single value. The first time that the callback is run there is no "return value of the previous calculation". If supplied, an initial value may be used in its place. Otherwise the iterativeObject element at index 0 is used as the initial value and iteration starts from the next element (index 1 instead of index 0).

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>\*</code> - The value that results from running the "reducer" callback function to completion over the entire iterativeObject.  
**Future**: pass name to callback.  

| Param | Type | Description |
| --- | --- | --- |
| callbackFn | <code>reduceCb</code> | "Reducer" function. |
| [initialValue] | <code>number</code> | A value to which previousValue is initialized the first time the callback is called. If initialValue is specified, that also causes currentValue to be initialized to the first value in the iterativeObject. If initialValue is not specified, previousValue is initialized to the first value in the iterativeObject, and currentValue is initialized to the second value in the iterativeObject. |

<a name="module_IterativeObject..reduceRight"></a>

### IterativeObject~reduceRight(callbackFn, [initialValue]) ⇒ <code>\*</code>
Applies a function against an accumulator and each value of the iterativeObject (from right-to-left) to reduce it to a single value.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>\*</code> - The value that results from the reduction.  
**Future**: pass name to callback.  

| Param | Type | Description |
| --- | --- | --- |
| callbackFn | <code>reduceRightCb</code> | Function to execute on each value in the iterativeObject. |
| [initialValue] | <code>number</code> | Value to use as accumulator to the first call of the callbackFn. If no initial value is supplied, the last element in the iterativeObject will be used and skipped. Calling reduce or reduceRight on an empty iterativeObject without an initial value creates a TypeError. |

<a name="module_IterativeObject..reverse"></a>

### IterativeObject~reverse() ⇒ <code>Object</code>
Reverses the iteration order in place and returns this iterativeObject.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>Object</code> - Reference to this iterativeObject.  
<a name="module_IterativeObject..some"></a>

### IterativeObject~some(callbackFn, [thisArg]) ⇒ <code>boolean</code>
Tests whether at least one element in the iterativeObject passes the test implemented by the provided function. It returns true if, in the iterativeObject, it finds an element for which the provided function returns true; otherwise it returns false. It doesn't modify the iterativeObject.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>boolean</code> - True if the callback function returns a truthy value for at least one element in the iterativeObject. Otherwise, false.  

| Param | Type | Description |
| --- | --- | --- |
| callbackFn | <code>someCb</code> | Function to test each element. |
| [thisArg] | <code>object</code> | A value to use as this when executing callbackFn. 		If not provided, undefined will be used as the this value. |

<a name="module_IterativeObject..sort"></a>

### IterativeObject~sort(callbackFn) ⇒ <code>Object</code>
Sorts the elements of an iterativeObject in place and returns the reference to the iterativeObject, now sorted. The default sort order is ascending, built upon converting the element values into strings, then comparing their sequences of UTF-16 code units values.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>Object</code> - Reference to this iterativeObject.  

| Param | Type | Description |
| --- | --- | --- |
| callbackFn | <code>sortCb</code> | Specifies a function that defines the sort order. If omitted, the iterativeObject values are converted to strings, then sorted according to each character's Unicode code point value. If compareFn is supplied, all non-undefined elements are sorted according to the return value of the compare function (all undefined elements are sorted to the end of the iterativeObject, with no call to compareFn). |

<a name="module_IterativeObject..toLocaleString"></a>

### IterativeObject~toLocaleString() ⇒ <code>String</code>
Returns a string representing the values of the iterativeObject. The values are converted to Strings using their toLocaleString methods and these Strings are separated by a locale-specific string.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>String</code> - A string representing the elements of the iterativeObject.  
<a name="module_IterativeObject..toString"></a>

### IterativeObject~toString(locales, options) ⇒ <code>String</code>
Returns a string representing the iterativeObject values.

**Kind**: inner method of [<code>IterativeObject</code>](#module_IterativeObject)  
**Returns**: <code>String</code> - A string representing the iterativeObject values.  

| Param | Type | Description |
| --- | --- | --- |
| locales | <code>String</code> | A string with a BCP 47 language tag, or an array of such strings. |
| options | <code>Object</code> | Options object passed to the toLocaleString method of each value. |

<a name="module_IterativeObject..forEachCb"></a>

### IterativeObject~forEachCb : <code>function</code>
Callback for IterativeObject.forEach.

**Kind**: inner typedef of [<code>IterativeObject</code>](#module_IterativeObject)  

| Param | Type | Description |
| --- | --- | --- |
| iObjectValue | <code>\*</code> | The value of the current element being processed, sourced from a clone of the IterativeObject. 		If the element is updated, its updated value will be provided. 		If the element is removed, its original value will be provided. |
| iObjectIndex | <code>number</code> | Index of the current value. |
| iterativeObject | <code>IterativeObject</code> | The IterativeObject being iterated over. |
| iObjectName | <code>string</code> | Name of the current value. 		If the element is updated, its updated name will be provided. 		If the element is removed, its original name will be provided. |

<a name="module_IterativeObject..everyCb"></a>

### IterativeObject~everyCb : <code>function</code>
Callback for IterativeObject.every.

**Kind**: inner typedef of [<code>IterativeObject</code>](#module_IterativeObject)  

| Param | Type | Description |
| --- | --- | --- |
| iObjectValue | <code>\*</code> | Value of current element. |
| iObjectIndex | <code>number</code> | Index of current element. |
| iterativeObject | <code>IterativeObject</code> | The IterativeObject being iterated. |
| iObjectName | <code>string</code> | Name of current element. |

<a name="module_IterativeObject..filterCb"></a>

### IterativeObject~filterCb : <code>function</code>
Callback for IterativeObject.filter.

**Kind**: inner typedef of [<code>IterativeObject</code>](#module_IterativeObject)  

| Param | Type | Description |
| --- | --- | --- |
| iObjectValue | <code>\*</code> | Value of current element. |
| iObjectIndex | <code>number</code> | Index of current element. |
| iterativeObject | <code>IterativeObject</code> | The IterativeObject being iterated. |
| iObjectName | <code>string</code> | Name of current element. |

<a name="module_IterativeObject..mapCb"></a>

### IterativeObject~mapCb : <code>function</code>
Callback for IterativeObject.map.

**Kind**: inner typedef of [<code>IterativeObject</code>](#module_IterativeObject)  

| Param | Type | Description |
| --- | --- | --- |
| iObjectValue | <code>\*</code> | Value of current element. |
| iObjectIndex | <code>number</code> | Index of current element. |
| iterativeObject | <code>IterativeObject</code> | The IterativeObject being iterated. |
| iObjectName | <code>string</code> | Name of current element. |

<a name="module_IterativeObject..reduceCb"></a>

### IterativeObject~reduceCb : <code>function</code>
Callback for IterativeObject.reduce.

**Kind**: inner typedef of [<code>IterativeObject</code>](#module_IterativeObject)  

| Param | Type | Description |
| --- | --- | --- |
| previousValue | <code>\*</code> | The value resulting from the previous call to callbackFn. On first call, initialValue if specified, otherwise the value of index 0. |
| currentValue | <code>\*</code> | The value of the current element. On first call, the value of index 0 if an initialValue was specified, otherwise the value of index 1. |
| currentIndex | <code>number</code> | Index of current element. |
| iterativeObject | <code>IterativeObject</code> | The IterativeObject being iterated. |

<a name="module_IterativeObject..reduceRightCb"></a>

### IterativeObject~reduceRightCb : <code>function</code>
Callback for IterativeObject.reduceRight.

**Kind**: inner typedef of [<code>IterativeObject</code>](#module_IterativeObject)  

| Param | Type | Description |
| --- | --- | --- |
| accumulator | <code>\*</code> | The value previously returned in the last invocation of the callback, or initialValue, if supplied. |
| currentValue | <code>\*</code> | The current element's value. |
| index | <code>number</code> | The index of the current element. |
| iterativeObject | <code>IterativeObject</code> | The IterativeObject being iterated. |

<a name="module_IterativeObject..someCb"></a>

### IterativeObject~someCb : <code>function</code>
Callback for IterativeObject.some.

**Kind**: inner typedef of [<code>IterativeObject</code>](#module_IterativeObject)  

| Param | Type | Description |
| --- | --- | --- |
| iObjectValue | <code>\*</code> | Value of current element. |
| iObjectIndex | <code>number</code> | Index of current element. |
| iterativeObject | <code>IterativeObject</code> | The IterativeObject being iterated. |
| iObjectName | <code>string</code> | Name of current element. |

<a name="module_IterativeObject..sortCb"></a>

### IterativeObject~sortCb : <code>function</code>
Callback for IterativeObject.sort.

**Kind**: inner typedef of [<code>IterativeObject</code>](#module_IterativeObject)  

| Param | Type | Description |
| --- | --- | --- |
| aValue | <code>number</code> | First element's value for comparison. |
| bValue | <code>number</code> | Second element's value for comparison. |
| aName | <code>number</code> | First element's name for comparison. |
| bName | <code>number</code> | Second element's name for comparison. |

<a name="NameValuePair"></a>

## NameValuePair : <code>Array</code>
Structured array containing a name and corresponding value.

**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| 0 | <code>string</code> | Name of value. |
| 1 | <code>\*</code> | Named value. |

<a name="NameValuePairs"></a>

## NameValuePairs : [<code>Array.&lt;NameValuePair&gt;</code>](#NameValuePair)
Array of NameValuePairs

**Kind**: global typedef  
