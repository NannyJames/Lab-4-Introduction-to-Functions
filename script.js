function greet(Name) {
return `Hello ${Name}`;

}
console.log(greet("Nanny"));


function addNumbers(num1, num2) {
    return num1 + num2;
}

let x = 10;
function changevalue () {
    let x = 15
    console.log(x)
}
changevalue();
console.log(x)

function outerFunction() {
let count = 0;
return function () {
 count++; 
 console.log(count);
 return count;
}


}