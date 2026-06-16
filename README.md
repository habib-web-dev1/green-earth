1.  What is the difference between var, let, and const?
    Ans:
    var: var is a keyword which is used to declare the variables. you can reassign same name variable lot of time. you can use it outside of a function.
    let: let is a keyword which is used to declare the variables. you not give same name of a variable if you declare it with let but you can change the value of that variables. it is accessible in block scope.
    const: const also used for declare variables. you can not change the value of a variables and its name. it is not possible to redeclare in the same scope

2) What is the difference between map(), forEach(), and filter()?
   Ans:
   Map: It is used in array. if you want to use map in other prototype then you have to convert in array first then use map method.it creates a new array not change the original array.it just transform the data.
   foreach: It is use to get every each value of an array. it does not give result.
   filter: It is used to execute result on condition. when you give the condition then it give the result. if multiple item match with the condition it will give all the match result if nothing match then give blank array.
3) What are arrow functions in ES6?
   Ans:
   arrow function: In this function the function expression is different. no need to write function word. arrow function syntax is const functionName = (parameter, parameter)=>{}. don't use arrow function in object method it gives undefined, not use this type of syntax const User = (name) => { this.name = name; }; const u = new User("Ahsan"); it gives you error.
4) How does destructuring assignment work in ES6?
   Ans:
   Destructuring: Destructuring is used to get values from array and object property and assign them in a variables. for array it assign the variable according to their index. an object it assigning them to variables with the same name as the property.
5) Explain template literals in ES6. How are they different from string concatenation?
   Ans:
   literals in ES6: It is used to deal with string value. if you use string in a word there will be no problem but if you declare with two or more word then it does not work. to solve this problem literals is introduced in javascript. when you use string which contain space and more word then you write the string inside the bacticks (``) then the string will work properly.
