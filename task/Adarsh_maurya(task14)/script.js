let n = 153 ;
let sum = 0;
 
// sum of first n numbers

for(let i=0; i<n; i++){
    sum=sum+i;
}
console.log(`Sum of first ${n} numbers is: ${sum}`);
//table of n
for(let i=1; i<=10; i++){
    console.log(`table of ${n} is: ${n} * ${i} = ${n*i}`);
}
// for prime noumber
if(n < 2) {
    console.log(`${n} is not a prime number`);
} else {
    let isPrime = true;
    for(let i=2; i<=Math.sqrt(n); i++){
        if(n % i === 0){
            isPrime = false;
            break;
        }
    }
    if(isPrime){
        console.log(`${n} is a prime number`);
    } else {
        console.log(`${n} is not a prime number`);
    }
}
 // all its factors
console.log(`Factors of ${n} are:`);
for(let i=1; i<=n; i++){
    if(n % i === 0){
        console.log(i);
    }
}
// sum of all degite of a number
let num = n;
let digitSum = 0;
while(num > 0){
    digitSum += num % 10;
    num = Math.floor(num / 10);
}
console.log(`Sum of digits of ${n} is: ${digitSum}`)
//check armstrong number
let armstrongNum = n;
let armstrongSum = 0;
let temp = armstrongNum;
while(temp > 0){
    let digit = temp % 10;
    armstrongSum += Math.pow(digit, 3);
    temp = Math.floor(temp / 10);
}
if(armstrongSum === armstrongNum){
    console.log(`${n} is an Armstrong number`);
} else {
    console.log(`${n} is not an Armstrong number`);
}