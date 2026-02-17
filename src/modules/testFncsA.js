const letters = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];

function capitalize(string) {
  const fl = string[0].toUpperCase();
  const newStr = fl + string.substring(1);
  return newStr;
}

function reverseString(string) {
  const strArr = string.split("");
  strArr.reverse();
  return strArr.join("");
}

function calculator() {
  const calc = {};

  calc.add = (a, b) => {
    return parseFloat(a) + parseFloat(b);
  };

  calc.subtract = (a, b) => {
    return parseFloat(a) - parseFloat(b);
  };

  calc.divide = (a, b) => {
    return parseFloat(a) / parseFloat(b);
  };

  calc.multiply = (a, b) => {
    return parseFloat(a) * parseFloat(b);
  };

  return calc;
}

function ceasarCipher(string, shift = 0) {
  if (shift == 0) return string;
  const strArr = string.split("");
  const newStr = strArr.reduce((accum, char, index) => {
    const lowerIndex = letters.findIndex((letter) => letter === char);
    if (lowerIndex >= 0) {
      return accum + letters[shiftChar(lowerIndex)];
    } else {
      const upperIndex = isUpper(char);
      if (upperIndex >= 0) {
        return accum + letters[shiftChar(upperIndex)].toUpperCase();
      } else return accum + `${char}`;
    }
  }, "");

  return newStr;

  function shiftChar(charIndex) {
    let index = charIndex;
    if (charIndex + shift > letters.length - 1) {
      index = charIndex + shift - letters.length;
    } else if (charIndex + shift < 0) {
      index = letters.length - Math.abs(charIndex + shift);
    } else index = charIndex + shift;
    return index;
  }

  function isUpper(char) {
    return letters.findIndex((letter) => letter.toUpperCase() === char);
  }
}

function analyzeArray(array) {
  let total = 0;
  let min = array[0];
  let max = array[0];
  let length;
  array.forEach((val, ind) => {
    total = total + parseFloat(val);
    min = val < min ? val : min;
    max = val > max ? val : max;
    length = ind + 1;
  });
  return { avg: total / length, min, max, length };
}

export { capitalize, reverseString, calculator, ceasarCipher, analyzeArray };
