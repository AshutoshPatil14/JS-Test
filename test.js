// 1. Write a function that takes an array of integers and returns a new array containing only the elements that appear more than once.

// let arr = [4, 5, 9, 4, 9, 2];

// function findDuplicates(arr) {
//     let obj = {};
//     let newArr = [];
//     for (let i = 0; i < arr.length; i++) {
//         if (!obj[arr[i]]) {
//             obj[arr[i]] = 1;
//         } else {
//             obj[arr[i]]++;
//         }
//     }

//     for (const k in obj) {
//         if (obj[k] > 1) {
//             newArr.push(Number(k));
//         }
//     }
//     return newArr;
// }

// console.log(findDuplicates(arr));

// 2. Write a function to rotate a 2D matrix (n x n) by 90 degrees clockwise.

// let matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9],
// ];

// function rotateBy90(matrix) {
//   let n = matrix.length;

//   for (let i = 0; i < n; i++) {
//     for (let j = i; j < n; j++) {
//       let temp = matrix[i][j];
//       matrix[i][j] = matrix[j][i];
//       matrix[j][i] = temp;
//       console.log(matrix, "Loop1");
//     }
//   }
//   for (let i = 0; i < n; i++) {
//     for (let j = 0; j < n / 2; j++) {
//       let temp = matrix[i][j];
//       matrix[i][j] = matrix[i][n - 1 - j];
//       matrix[i][n - 1 - j] = temp;
//       console.log(matrix, "Loop2");
//     }
//   }

//   return matrix;
// }

// console.log(rotateBy90(matrix));

// 3. Implement binary search to find the index of a given number in a sorted array. If not found, return -1.

// let arr = [2, 5, 7, 10, 14, 20];

// function binarySearch(arr, target) {
//   let left = 0;
//   let right = arr.length - 1;

//   while (left <= right) {
//     let mid = Math.floor((left + right) / 2);
//     if (arr[mid] === target) {
//       return mid;
//     } else if (arr[mid] < target) {
//       left = mid + 1;
//     } else {
//       right = mid - 1;
//     }
//   }

//   return -1;
// }

// console.log(binarySearch(arr, 10));

// 4. Write a function to find the maximum sum of any contiguous subarray of size k.

// let arr = [2, 1, 5, 1, 3, 2];
// let k = 3;

// function findSum(arr, k) {
//     let sum = 0;
//     let max = 0;

//     for (let i = 0; i < k; i++) {
//         sum += arr[i];
//     }

//     return sum;
// }

// console.log(findSum(arr, k));

// 5. Write a function to find the longest substring without repeating characters.

// let str = "abcabcbb";

// function longestSubstring(str) {
//   let n = str.length;
//   let max = 0;
//   let maxStr = "";

//   for (let i = 0; i < n; i++) {
//     let temp = "";

//     for (let j = i; j < n; j++) {
//       if (temp.indexOf(str[j]) === -1) {
//         temp += str[j];
//       } else {
//         break;
//       }
//     }

//     if (temp.length > max) {
//       max = temp.length;
//       maxStr = temp;
//     }
//   }

//   return maxStr;
// }

// console.log(longestSubstring(str));
