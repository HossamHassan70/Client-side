let x = 5;
for (let i = 1; i <= 10; i++) {
    console.log(x * i); 
}
// console.log(i); // ReferenceError: i is not defined


let count = 0;
while (count < 5) {
    console.log(count);
    count++;
}

let j = 1;
do {
    console.log('Hello');
    j+=2; // 3 5 7
}while(j <= 7)

// var userName = prompt('Enter Your Name: ');
// while(true){
//     if (userName) {
//         console.log('Welcome ' + userName);
//         break;
//     } else {
//         userName = prompt('Invalid: Please Enter Your Name: ');
//     }
// }

for (let i =0; i<=10; i++) {
    if (i % 2 == 1) {
        continue;
    }
    console.log(i);
}

var response = confirm('Are you sure you want to continue?');
console.log(response);