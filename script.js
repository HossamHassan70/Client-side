// Accessing document elements

const myPara = document.getElementById("para1");
console.log(myPara);


const element = document.getElementsByTagName("p");
console.log(element[1]);


// Access a paragraph Element
const myPara1 = document.querySelector(".demo");
console.log(myPara1.innerHTML)
// Change the content of the Element
myPara1.innerHTML = "Hello World!";
