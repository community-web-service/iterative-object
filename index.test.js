// @future Reduce hard coding.
// @future Ensure structure does not need to be improved.

// Import the IterativeObject implementation
const IterativeObject = require('./index.js');

// Central test data used for most tests
const defaultNameValuePairs = [
  ["int", 1],
  ["LETTER", "A"],
  [111, "xxx"],
  ["object", { a: 1, b: "b", c: null }],
  ["array", [1, 2, 3]]
];

const cloneNameValuePairs = () => defaultNameValuePairs.slice();

// Custom data used in specific tests
const sortTestPairs = [
  ["first", 10],
  ["second", 2],
  ["third", 1]
];
// Derive expected sort order by applying localeCompare to the stringified values:
const sortExpected = [...sortTestPairs].sort(([, aValue], [, bValue]) =>
  String(aValue).localeCompare(String(bValue))
);

const lastIndexTestPairs = [
  ["first", "A"],
  ["second", "B"],
  ["third", "A"],
  ["fourth", "C"],
  ["fifth", "A"]
];

const verifyObjectState = (object, expectedPairs) => {
  expect(object.getAsNameValuePairs()).toEqual(expectedPairs);
  expect(object.getAsArray()).toEqual(expectedPairs.map(pair => pair[1]));
  expect(object.getAsObject()).toEqual(Object.fromEntries(expectedPairs));
};

describe("IterativeObject", () => {
  /* ====================================================
     Constructor & Default State
  ==================================================== */
  describe("Constructor & Default State", () => {
    test("should initialize with name-value pairs", () => {
      const obj = new IterativeObject(defaultNameValuePairs);
      verifyObjectState(obj, defaultNameValuePairs);
    });

    test("should initialize as empty when no arguments are passed", () => {
      const obj = new IterativeObject();
      verifyObjectState(obj, []);
    });
  });

  /* ====================================================
     Accessor Methods
  ==================================================== */
  describe("Accessor Methods", () => {
    let obj;
    beforeEach(() => {
      obj = new IterativeObject(cloneNameValuePairs());
    });

    test("getByIndex retrieves the correct value", () => {
      expect(obj.getByIndex(1)).toBe("A");
      expect(obj.getByIndex(3)).toEqual({ a: 1, b: "b", c: null });
    });

    test("getByName retrieves the correct value", () => {
      expect(obj.getByName("int")).toBe(1);
      expect(obj.getByName(111)).toBe("xxx");
    });

    test("getAsArray returns values in an array", () => {
      expect(obj.getAsArray()).toEqual(defaultNameValuePairs.map(pair => pair[1]));
    });

    test("getAsObject returns values as an object", () => {
      expect(obj.getAsObject()).toEqual(Object.fromEntries(defaultNameValuePairs));
    });

    test("getAsNameValuePairs returns name-value pairs", () => {
      expect(obj.getAsNameValuePairs()).toEqual(defaultNameValuePairs);
    });

    test("indexOfName and nameOfIndex return the correct values", () => {
      expect(obj.indexOfName("int")).toBe(0);
      expect(obj.nameOfIndex(0)).toBe("int");
      expect(obj.indexOfName(111)).toBe(2);
      expect(obj.nameOfIndex(2)).toBe(111);
    });

    test("indexOfValue and nameOfValue behave correctly", () => {
      expect(obj.indexOfValue(1)).toBe(0);
      expect(obj.indexOfValue("A")).toBe(1);
      expect(obj.indexOfValue("xxx")).toBe(2);
      expect(obj.indexOfValue([1, 2, 3])).toBe(4);
      expect(obj.nameOfValue(1)).toBe("int");
      expect(obj.nameOfValue("A")).toBe("LETTER");
      expect(obj.nameOfValue("xxx")).toBe(111);
      expect(obj.nameOfValue([1, 2, 3])).toBe("array");
    });

    test("indexOfValue returns -1 for a non-existent value", () => {
      expect(obj.indexOfValue("nonexistent")).toBe(-1);
      expect(obj.indexOfValue(null)).toBe(-1);
      expect(obj.indexOfValue(undefined)).toBe(-1);
    });

    test("hasIndex and hasName return proper booleans", () => {
      expect(obj.hasIndex(0)).toBe(true);
      expect(obj.hasIndex(obj.getLength() - 1)).toBe(true);
      expect(obj.hasIndex(obj.getLength())).toBe(false);
      expect(obj.hasIndex(-1)).toBe(false);
      expect(obj.hasName("int")).toBe(true);
      expect(obj.hasName("fakeName")).toBe(false);
    });
  });

  /* ====================================================
     Mutator Methods
  ==================================================== */
  describe("Mutator Methods", () => {
    let obj;
    beforeEach(() => {
      obj = new IterativeObject(cloneNameValuePairs());
    });

    test("setByIndex updates the correct value", () => {
      obj.setByIndex(1, "B");
      expect(obj.getByIndex(1)).toBe("B");
    });

    test("setByIndex throws ReferenceError when index not found", () => {
      expect(() => obj.setByIndex(999, "someValue")).toThrow("Index not Found.");
    });

    test("setByName updates the correct value", () => {
      obj.setByName("int", 42);
      expect(obj.getByName("int")).toBe(42);
    });

    test("setByName throws ReferenceError when name not found", () => {
      expect(() => obj.setByName("fakeName", "someValue")).toThrow("Name not Found.");
    });

    test("push adds an element and throws on duplicate name", () => {
      const newObj = new IterativeObject();
      newObj.push("dupName", 100);
      expect(() => newObj.push("dupName", 200)).toThrow(RangeError);
    });

    test("pop removes and returns the last element", () => {
      const original = cloneNameValuePairs();
      const lastPair = original[original.length - 1];
      const poppedValue = obj.pop();
      expect(poppedValue).toEqual(lastPair[1]);
      original.pop();
      verifyObjectState(obj, original);
    });

    test("pop on empty object returns undefined", () => {
      const emptyObj = new IterativeObject();
      expect(emptyObj.pop()).toBeUndefined();
    });

    test("shift removes and returns the first element", () => {
      const original = cloneNameValuePairs();
      const firstPair = original[0];
      const shiftedValue = obj.shift();
      expect(shiftedValue).toEqual(firstPair[1]);
      original.shift();
      verifyObjectState(obj, original);
    });

    test("shift on empty object returns undefined", () => {
      const emptyObj = new IterativeObject();
      expect(emptyObj.shift()).toBeUndefined();
    });

    test("unshift adds an element at the beginning and throws on duplicate", () => {
      const newName = "newElement";
      const newValue = 999;
      const originalLength = obj.getLength();
      const newLength = obj.unshift(newName, newValue);
      expect(newLength).toBe(originalLength + 1);
      expect(obj.getByIndex(0)).toEqual(newValue);
      expect(() => obj.unshift(newName, 123)).toThrow(RangeError);
    });

    test("deleteByIndex removes the correct element", () => {
      const cloned = cloneNameValuePairs();
      cloned.splice(1, 1);
      obj.deleteByIndex(1);
      verifyObjectState(obj, cloned);
    });

    test("deleteByIndex returns false for out-of-bound indices", () => {
      const iterObj = new IterativeObject(cloneNameValuePairs());
      expect(iterObj.deleteByIndex(-1)).toBe(false);
      expect(iterObj.deleteByIndex(iterObj.getLength())).toBe(false);
    });

    test("deleteByName removes the correct element", () => {
      const cloned = cloneNameValuePairs();
      cloned.splice(0, 1);
      obj.deleteByName("int");
      verifyObjectState(obj, cloned);
    });

    test("deleteByName returns false when name is not found", () => {
      const iterObj = new IterativeObject(cloneNameValuePairs());
      expect(iterObj.deleteByName("nonexistentName")).toBe(false);
    });

    test("clear empties the IterativeObject", () => {
      obj.clear();
      verifyObjectState(obj, []);
    });
  });

  /* ====================================================
     Iteration Methods
  ==================================================== */
  describe("Iteration Methods", () => {
    let obj;
    let customThis;
    beforeEach(() => {
      obj = new IterativeObject(cloneNameValuePairs());
      customThis = { dummy: true, multiplier: 3 };
    });

    test("forEach executes for every element with correct arguments", () => {
      const callbackFn = jest.fn();
      obj.forEach(callbackFn);
      defaultNameValuePairs.forEach(([name, value], index) => {
        expect(callbackFn).toHaveBeenNthCalledWith(index + 1, value, index, obj, name);
      });
    });

    test("forEach handles optional thisArg correctly", () => {
      const callbackFn = jest.fn();
      obj.forEach(callbackFn, customThis);
      defaultNameValuePairs.forEach((_pair, index) => {
        expect(callbackFn.mock.instances[index]).toBe(customThis);
      });
    });

    test("forEach uses fallback when an element is removed during iteration", () => {
      const pairs = [
        ["a", 1],
        ["b", 2],
        ["c", 3]
      ];
      const iterObj = new IterativeObject(pairs);
      const callback = jest.fn((value, index, o, name) => {
        if (index === 0) { o.pop(); }
      });
      iterObj.forEach(callback);
      const thirdCall = callback.mock.calls[2];
      expect(thirdCall[0]).toBe(3);
      expect(thirdCall[1]).toBe(2);
      expect(thirdCall[3]).toBe("c");
    });

    test("map transforms values correctly", () => {
      const mapped = obj.map(value => (typeof value === "number" ? value * 2 : value));
      // Derive expected from defaultNameValuePairs
      const expected = cloneNameValuePairs().map(([name, value]) => {
        return [name, typeof value === "number" ? value * 2 : value];
      });
      verifyObjectState(mapped, expected);
    });

    test("map handles optional thisArg correctly", () => {
      const mapped = obj.map(function (value) {
        return typeof value === "number" ? this.multiplier * value : value;
      }, customThis);
      // Derive expected from defaultNameValuePairs:
      const expected = cloneNameValuePairs().map(([name, value]) => {
        return [name, typeof value === "number" ? customThis.multiplier * value : value];
      });
      verifyObjectState(mapped, expected);
    });

    test("filter excludes elements based on callback", () => {
      // Here we want to keep only numeric values. From defaultNameValuePairs, that's only ["int", 1].
      const filtered = obj.filter(value => typeof value === "number");
      verifyObjectState(filtered, [["int", 1]]);
    });

    test("filter handles optional thisArg correctly", () => {
      const filtered = obj.filter(function (value) {
        return typeof value === "number" && value > 0;
      }, customThis);
      verifyObjectState(filtered, [["int", 1]]);
    });

    test("reduce aggregates values correctly with initial value", () => {
      // Derive expected by reducing defaultNameValuePairs over numeric values
      const expected = cloneNameValuePairs().reduce((acc, [, value]) => 
        typeof value === "number" ? acc + value : acc, 0);
      const result = obj.reduce((acc, value) => (typeof value === "number" ? acc + value : acc), 0);
      expect(result).toBe(expected);
    });

    test("reduce aggregates values correctly without initial value", () => {
      // Since our default array starts with a number (1), the native behavior should be fine.
      const result = obj.reduce((acc, value) => {
        if (typeof acc !== "number") acc = 0;
        return typeof value === "number" ? acc + value : acc;
      });
      // Derive expected by reducing the array obtained from getAsArray()
      const expected = obj.getAsArray().reduce((acc, value) => 
        typeof value === "number" ? acc + value : acc);
      expect(result).toBe(expected);
    });

    test("reduce throws error on empty object without initial value", () => {
      const emptyObj = new IterativeObject();
      expect(() => emptyObj.reduce((acc, value) => acc + value))
        .toThrow(TypeError);
    });

    test("reduceRight aggregates values correctly", () => {
      obj.push("num", 10);
      const result = obj.reduceRight((acc, value) => (typeof value === "number" ? acc + value : acc), 0);
      // Derive expected using native array reduceRight on getAsArray()
      const expected = obj.getAsArray().reduceRight((acc, value) =>
        typeof value === "number" ? acc + value : acc, 0);
      expect(result).toBe(expected);
    });

    test("reduceRight throws error on empty object without initial value", () => {
      const emptyObj = new IterativeObject();
      expect(() => {
        emptyObj.reduceRight((acc, value) => acc + value);
      }).toThrowError(TypeError);
    });

    test("some correctly identifies matching elements", () => {
      expect(obj.some(value => value === "A")).toBe(true);
      expect(obj.some(value => value === "nonexistent")).toBe(false);
    });

    test("every checks all elements correctly", () => {
      expect(obj.every(value => typeof value !== "undefined")).toBe(true);
      expect(obj.every(value => typeof value === "number")).toBe(false);
    });
  });

  /* ====================================================
     Transformation / Utility Methods
  ==================================================== */
  describe("Transformation / Utility Methods", () => {
    let obj;
    beforeEach(() => {
      obj = new IterativeObject(cloneNameValuePairs());
    });

    describe("slice & splice", () => {
      test("slice returns a new IterativeObject with a subset of elements", () => {
        const expectedSlice = cloneNameValuePairs().slice(1, 3);
        const sliced = obj.slice(1, 3);
        verifyObjectState(sliced, expectedSlice);
        const expectedSliceNegative = cloneNameValuePairs().slice(-2);
        const slicedNegative = obj.slice(-2);
        verifyObjectState(slicedNegative, expectedSliceNegative);
      });

      describe("splice", () => {
        test("defaults spliceNames and spliceEnd when undefined", () => {
          const original = cloneNameValuePairs();
          const spliced = obj.splice(1);
          expect(spliced.getLength()).toBe(0);
          verifyObjectState(obj, original);
        });

        test("removes elements and inserts new ones", () => {
          const original = cloneNameValuePairs();
          const removed = obj.splice(1, 2, ["new1", "new2"], [100, 200]);
          verifyObjectState(removed, original.slice(1, 3));
          const expectedAfter = [
            original[0],
            ["new1", 100],
            ["new2", 200],
            ...original.slice(3)
          ];
          verifyObjectState(obj, expectedAfter);
        });

        test.each([
          // [spliceBegin, spliceEnd, spliceNames]
          [1, 3, ["int"]],     // "int" is at index 0 (below allowed range)
          [0, 0, ["LETTER"]],  // "LETTER" is at index 1 (above allowed range)
          [3, 1, [111]]        // Inverted range: (true, true) condition
        ])(
          "throws RangeError when spliceNames contains a name outside the allowed range",
          (spliceBegin, spliceEnd, spliceNames) => {
            expect(() => {
              obj.splice(spliceBegin, spliceEnd, spliceNames, [999]);
            }).toThrow(RangeError);
          }
        );

        test("does not throw when spliceNames exist within allowed range (false, false)", () => {
          // "LETTER" is at index 1, so with spliceBegin=1, spliceEnd=3 it is allowed.
          expect(() => {
            obj.splice(1, 3, ["LETTER"], [200]);
          }).not.toThrow();
        });
      });
    });

    test("reverse reverses the order of elements", () => {
      const expectedReverse = cloneNameValuePairs().slice().reverse();
      obj.reverse();
      verifyObjectState(obj, expectedReverse);
    });

    describe("sort method", () => {
      test("sort defaults to localeCompare when no compareFn is provided", () => {
        // Use custom data for sort test; expected output is derived from the sortTestPairs.
        const iterObj = new IterativeObject(sortTestPairs);
        iterObj.sort(); // Call without compareFn
        verifyObjectState(iterObj, sortExpected);
      });

      test("sort uses provided compareFn and preserves order when compareFn returns 0", () => {
        const iterObj = new IterativeObject(sortTestPairs);
        const zeroCompare = jest.fn(() => 0);
        iterObj.sort(zeroCompare);
        expect(zeroCompare).toHaveBeenCalled();
        // Since compareFn always returns 0, the order should be unchanged.
        verifyObjectState(iterObj, sortTestPairs);
      });
    });

    test("join returns a joined string of values", () => {
      const separator = "-";
      expect(obj.join(separator)).toEqual(obj.getAsArray().join(separator));
    });

    test("lastIndexOf returns correct index when fromIndex is provided", () => {
      // Use custom data for lastIndexOf test
      const testPairs = [
        ["first", "A"],
        ["second", "B"],
        ["third", "A"],
        ["fourth", "C"]
      ];
      const objWithFromIndex = new IterativeObject(testPairs);
      expect(objWithFromIndex.lastIndexOf("A", 2)).toBe(2);
      expect(objWithFromIndex.lastIndexOf("A", 1)).toBe(0);
    });

    test("lastIndexOf returns correct index when no fromIndex is provided", () => {
      const iterObj = new IterativeObject(lastIndexTestPairs);
      expect(iterObj.lastIndexOf("A")).toBe(iterObj.getAsArray().lastIndexOf("A"));
    });

    test("toLocaleString returns a locale-specific string representation", () => {
      const result = obj.toLocaleString("en", { style: "decimal" });
      const expected = obj.getAsArray().toLocaleString("en", { style: "decimal" });
      expect(result).toEqual(expected);
    });

    test("toString returns a string representation of stored values", () => {
      expect(obj.toString()).toEqual(obj.getAsArray().toString());
    });
  });

  /* ====================================================
     Concatenation
  ==================================================== */
  describe("Concatenation", () => {
    test("concatIterativeObject merges two IterativeObjects", () => {
      const half = Math.floor(defaultNameValuePairs.length / 2);
      const left = defaultNameValuePairs.slice(0, half);
      const right = defaultNameValuePairs.slice(half);
      const leftObj = new IterativeObject(left);
      const rightObj = new IterativeObject(right);
      const merged = leftObj.concatIterativeObject(rightObj);
      verifyObjectState(merged, defaultNameValuePairs);
    });
  });
});
