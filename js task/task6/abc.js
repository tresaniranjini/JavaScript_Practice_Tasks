// What are the differences between call, apply, and bind?

/*
  // Using call() - passing individual arguments
  // Using apply() - passing arguments as an array
   // Using bind() - creating a new function with a fixed context
*/

const person = {
    firstName: 'Tresa',
    lastName: 'Selvam',
    fullName: function(city, country) {
      console.log(`${this.firstName} ${this.lastName} from ${city}, ${country}`);
    }
  };
  

  person.fullName.call({ firstName: 'Anto', lastName: 'Selvam' }, 'Kedah', 'Malaysia'); 
 
  

  person.fullName.apply({ firstName: 'Santo', lastName: 'Ruiz' }, ['Colombu', 'Srilanka']); 

  
 
  const boundFullName = person.fullName.bind({ firstName: 'Manya', lastName: 'Kate' }, 'TamilNadu', 'India');
  boundFullName(); 

  
