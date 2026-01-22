// What is currying in JavaScript?
// a function takes multiple arguments one at a time, instead of all at once.

function add(a) {
    return function(b) {
      return a + b;
    };
  }
  
  const add5 = add(5);
  console.log(add5(3));
  