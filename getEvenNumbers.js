function getEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}

// 使用示例
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = getEvenNumbers(numbers);
console.log(evenNumbers); // 输出: [2, 4, 6, 8, 10]

// 导出函数（如果需要在其他文件中使用）
module.exports = getEvenNumbers;
