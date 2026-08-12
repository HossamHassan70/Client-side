var obj = {
    name: 'Adham',
    age: 22,
    location: 'Minya',
    myFun: function (a,b) {
        return a * b;
    },
    getInfo: function(){
        return `Your Name is ${this.name} and Your Age is ${this.age}`
    }
}
console.log(obj);
console.log(obj['name']); //  Adham
console.log(obj.name);
console.log(obj.myFun(5,3));
console.log(obj.getInfo());









console.log(foo());
// console.log(myF()); // TypeError: myF is not a function

var myF = function foooo(){
    return 'Hello';
}
console.log(myF()); // Hello

function foo(){
    return 'Hello';
}




