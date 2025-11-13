let arr = [1, 2, 3, 4, 5];
let inputs = prompt("enter a number :");
let input = parseInt(inputs);

function Check(arr, input) {
  for (let i of arr) {
    if (input == i) {
      console.log(`${i} is already in the array`);
      console.log(arr);
      return;
    }
  }
  arr.push(input);
  console.log(arr);
}

Check(arr, input);
