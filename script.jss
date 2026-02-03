//1.
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

//2.
let i = 2;
while (i <= 10) {
  console.log(i);
  i += 2;
}

//3.
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
console.log(sum);

//4.
let num = 5;
let fact = 1;

while (num > 0) {
  fact *= num;
  num--;
}
console.log(fact);

//5.
for (let i = 1; i <= 5; i++) {
  console.log(i * i);
}

//6.
let i = 1;
while (i <= 5) {
  console.log(i * i * i);
  i++;
}

//7.
let names = ["Ram", "Shyam", "Sita", "Gita"];

for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}

//8.
let numbers = [10, 20, 30, 40];
let sum = 0;
let i = 0;

while (i < numbers.length) {
  sum += numbers[i];
  i++;
}
console.log(sum);

//9.
let arr = [1, 2, 3, 4, 5];

for (let i = arr.length - 1; i >= 0; i--) {
  console.log(arr[i]);
}

//10.
let nums = [25, 10, 45, 30];
let largest = nums[0];
let i = 1;

while (i < nums.length) {
  if (nums[i] > largest) {
    largest = nums[i];
  }
  i++;
}
console.log(largest);

//11.
let sum = 0;
for (let i = 2; i <= 20; i += 2) {
  sum += i;
}
console.log(sum);

//12.
let i = 1;
let product = 1;

while (i <= 15) {
  product *= i;
  i += 2;
}
console.log(product);

//13.
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "*";
  }
  console.log(row);
}

//14.
let i = 10;
while (i >= 1) {
  console.log(i);
  i--;
}

//15.
let fact = 1;
for (let i = 6; i >= 1; i--) {
  fact *= i;
}
console.log(fact);

//16.
let num = 123;
let sum = 0;

while (num > 0) {
  sum += num % 10;
  num = Math.floor(num / 10);
}
console.log(sum);

//17.
for (let i = 5; i >= 1; i--) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += i;
  }
  console.log(row);
}

//18.
let a = 0, b = 1, count = 0;

while (count < 10) {
  console.log(a);
  let next = a + b;
  a = b;
  b = next;
  count++;
}

//19.
for (let num = 2; num <= 20; num++) {
  let isPrime = true;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    console.log(num);
  }
}

//20.
let num = 12345;
let reverse = 0;

while (num > 0) {
  reverse = reverse * 10 + (num % 10);
  num = Math.floor(num / 10);
}
console.log(reverse);