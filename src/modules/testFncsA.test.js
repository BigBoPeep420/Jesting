import {
  capitalize,
  reverseString,
  calculator,
  ceasarCipher,
  analyzeArray,
} from "./testFncsA.js";

describe("capitalize function", () => {
  test("capitalize the word 'jest'", () => {
    expect(capitalize("jest")).toBe("Jest");
  });

  test("capitalize the word 'craZy'", () => {
    expect(capitalize("craZy")).toBe("CraZy");
  });

  test("capitalize the sentence 'the odin project.'", () => {
    expect(capitalize("the odin project.")).toBe("The odin project.");
  });
});

describe("reverseString function", () => {
  test("reverse the word 'jest'", () => {
    expect(reverseString("jest")).toBe("tsej");
  });

  test("reverse the word 'oDeNkIrK'", () => {
    expect(reverseString("oDeNkIrK")).toBe("KrIkNeDo");
  });

  test("reverse the sentence 'the odin project.'", () => {
    expect(reverseString("the odin project.")).toBe(".tcejorp nido eht");
  });
});

describe("calculator object functions", () => {
  const newCalc = calculator();
  test("add 1+1", () => {
    expect(newCalc.add(1, 1)).toBe(2);
  });
  test("add 421 + -1", () => {
    expect(newCalc.add(421, -1)).toBe(420);
  });
  test("add '1900' + 88", () => {
    expect(newCalc.add("1900", 88)).toBe(1988);
  });

  test("subtract 70 - 1", () => {
    expect(newCalc.subtract(70, 1)).toBe(69);
  });
  test("subtract 400 - -20", () => {
    expect(newCalc.subtract(400, -20)).toBe(420);
  });
  test("subtract '2000' - 12", () => {
    expect(newCalc.subtract("2000", 12)).toBe(1988);
  });

  test("divide 4761 / 69", () => {
    expect(newCalc.divide(4761, 69)).toBe(69);
  });
  test("divide 400 / -20", () => {
    expect(newCalc.divide(400, -20)).toBe(-20);
  });
  test("divide '2000' / 4", () => {
    expect(newCalc.divide("2000", 4)).toBe(500);
  });

  test("multiply 23 * 3", () => {
    expect(newCalc.multiply(23, 3)).toBe(69);
  });
  test("multiply -10 * -42", () => {
    expect(newCalc.multiply(-10, -42)).toBe(420);
  });
  test("multiply '248.5' * 8", () => {
    expect(newCalc.multiply("248.5", 8)).toBe(1988);
  });
});

describe("caesarCipher function", () => {
  test("encrypt 'abc' ^3", () => {
    expect(ceasarCipher("abc", 3)).toBe("def");
  });
  test("encrypt 'abc' ^6", () => {
    expect(ceasarCipher("abc", 6)).toBe("ghi");
  });
  test("encrypt 'def' ^-3", () => {
    expect(ceasarCipher("def", -3)).toBe("abc");
  });
  test("encrypt 'abc' ^-3", () => {
    expect(ceasarCipher("abc", -3)).toBe("xyz");
  });
  test("encrypt 'xyz' ^3", () => {
    expect(ceasarCipher("xyz", 3)).toBe("abc");
  });
  test("encrypt 'oDeNkIrK' ^3", () => {
    expect(ceasarCipher("oDeNkIrK", 3)).toBe("rGhQnLuN");
  });
  test("encrypt 'HeLLo' ^-3", () => {
    expect(ceasarCipher("HeLLo", -3)).toBe("EbIIl");
  });
  test("encrypt 'The Odin Project.' ^3", () => {
    expect(ceasarCipher("The Odin Project.", 3)).toBe("Wkh Rglq Surmhfw.");
  });
  test("encrypt 'HeLLo, WoRlD!", () => {
    expect(ceasarCipher("HeLLo, WoRlD!", 3)).toBe("KhOOr, ZrUoG!");
  });
});

describe("analyzeArray function", () => {
  const arrs = [
    { nums: [1, 8, 3, 4, 2, 6], res: { avg: 4, min: 1, max: 8, length: 6 } },
    { nums: [3, 7, 6, 2], res: { avg: 4.5, min: 2, max: 7, length: 4 } },
    { nums: [9, 2, 3, 4, 8], res: { avg: 5.2, min: 2, max: 9, length: 5 } },
  ];
  arrs.forEach((arr) => {
    const data = analyzeArray(arr.nums);
    test(`analyze ${arr.nums}`, () => {
      expect(data.avg).toBe(arr.res.avg);
      expect(data.min).toBe(arr.res.min);
      expect(data.max).toBe(arr.res.max);
      expect(data.length).toBe(arr.res.length);
    });
  });
});
