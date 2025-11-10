let globalCount = 7;

function localScope() {
  let localCount = 5;
  console.log("Inside localScope, localCount =", localCount);
}

localScope();

function modifyBoth() {
  globalCount = globalCount + 1;
  // localCount = localCount + 1; does not work 
  console.log("Inside modifyBoth:");
  console.log("globalCount =", globalCount);
  // console.log("localCount =", localCount); does not work 
}

modifyBoth();

console.log("Outside function, globalCount =", globalCount);


function Student() {
}

const student1 = ("Shaheed");
const student2 = ("Izhaar");
const student3 = ("Mohammad");
const student4 = ("Ndinani");
const student5 = ("Kamvalethu");
const student6 = ("Keanu");
const student7 = ("Ebrahim");

console.log(student1);
console.log(student2);
console.log(student3);
console.log(student4);
console.log(student5);
console.log(student6);
console.log(student7);

let individual= {
    firstName:'Mohammad',
    lastName:'Essack',
    favouritethings:{
    favouriteColour:'blue and purple',
    favouriteGame:'Valorant and Elden ring',
    }
}
console.log(individual)