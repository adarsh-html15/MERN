let arr = [4, 8, 2, 11, 6, 7, 10];

function findMaxNumber(arr) {
  let maxNum = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > maxNum) {
      maxNum = arr[i];
    }
  }

  return maxNum;
}

const calculateSum = function (arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum;
};

const countOddNumbers = (arr) => {
  let oddCount = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      oddCount++;
    }
  }

  return oddCount;
};

console.log('Maximum number:', findMaxNumber(arr));
console.log('Sum of array:', calculateSum(arr));
console.log('Odd numbers count:', countOddNumbers(arr));


