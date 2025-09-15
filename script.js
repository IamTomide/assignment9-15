// function to print even numbers within range user requests for
// function expression, for loop, type conversion

let geteven = (userrange) => {
    let stopnum = Number(userrange);
    console.log(stopnum);
    for (let i = 0; i <= stopnum; i++) {
        if (i % 2 == 0) {
            console.log(i);
        }  
    }
}
let userinput = prompt("Enter number to stop even numbers count");

geteven(userinput);


// check if user is an child, teen or an adult
// logical operators
let userage = prompt("How old are you");
let checkcategory = (age) => {
    let intage = Number(age);
    if (intage >= 0 && intage <= 12) {
        console.log("Hello, you belong in the children category");
    } else if (intage >= 13 && intage <= 19) {
        console.log("Hello, you belong in the teens category")
    } else {
        console.log("hello, you belong in the adult category")
    }
}

checkcategory(userage)

// getting to do list
// array, array methods, while loop
let tasks = [];

let input = prompt("Enter a task (type 'done' to finish):");

while (input !== "done") {
  let task = {
    name: input,
    completed: false
  }

  tasks.push(task);

  input = prompt("Enter a task (type 'done' to finish):");
}

console.log(" Your To-Do List:");
tasks.forEach(t => {
  console.log(`${t.name} - completed: ${t.completed}`);
});