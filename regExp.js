var myRegExp = /j.*t/i;
// jt, jsdsgd t, kgdjvdsdt
var reg=/j.*t/i;
var str="Jscript is the same of javascript";
var res= reg.exec(str);
console.log(res);

var emailPattern = /^[a-zA-Z0-9]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/