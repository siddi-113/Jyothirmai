// function show(){
//     alert("hello")
// }

// console.log("hello")
// let name="rahul"
// console.log(name)
// let a=10;
//   a=20;
// console.log(a)
// let product="laptop"
// let cost=40000
// console.log(product)
// console.log(cost)

// let id = Symbol("student");

// console.log(id);

// let x = Symbol("hello");
// let y = Symbol("hello");

// console.log(x);
// console.log(y);

// let course=8987654345678909876543456789n
// console.log( typeof(course))

// //string methods//

// let names = "Hello good";
// console.log(names.length);

// let raj = "HELLO";

// console.log(raj.charAt(4));


// let content="java script"
// console.log(content.includes("t"))

// let str = "JavaScript";

// console.log(str.at(0)); 
// console.log(str.at(-6));
// //slice//
// let nam="Application"
// console.log(nam.slice(-4))
// //replace//
// let re="hello  john"
// console.log(re.replace("john","ram"))
// //trim//
// let tr="       hello         world"
// console.log(tr.trimEnd())

// let strs = "               Hello       word  ";

// //console.log(strs.trimStart());
// // "Hello   "

// console.log(strs.trimEnd());
// // "   Hello"

// //replaceall
// let text = "Apple Apple Apple";
// console.log(text.replaceAll("Apple", "Mango"));
// //split
// let fruits = "Apple,Mango,Banana";

// console.log(fruits.split(","));

// //concat
// let firstName = "Rahul";
// let lastName = "Kumar";
// console.log(firstName.concat(" ", lastName));

// //array
//  let ar=["apple", "mango" ,"orange"]
//  console.log(ar)
// //object
//  let student={
//   course:"css",
//   age:22
//  }
//  console.log(student)



// //number methods

// //1.tostring()
// let num = 100;
// let result = num.toString();
// console.log(result);
// console.log(typeof result);

// //2.tofixed()
// let price = 99.5678;

// console.log(price.toFixed(1));
// console.log(price.toFixed(1));

// //3.number()
// let ab = "100";
// let results = Number(ab);
// console.log(results);
// console.log(typeof results);

// //4.parseInt() wholenumber
// let numb = "150.758";
// console.log(typeof(numb))
// console.log(parseInt(numb));

// //5.parseFloat integer
// let nu = "150.75895";
// console.log(parseFloat(nu));

// //6.isNaN
// let b = 100;
// console.log(isNaN(b));
// let c="hii"
// console.log(isNaN(c))

// //7.isInteger
// let d = -100;
// console.log(Number.isInteger(d));
// let ae= 10.5;
// console.log(Number.isInteger(ae));

//Arthmatic Opertaors
//addition
// let a = 10;
// let b = 20;
// console.log(a + b);
// //subtraction
// let c = 20;
// let d = 10;

// console.log(c - d);

//comparison opertaors
//1.equalto
// let a=10;
// let b="20"
// console.log(a==b)
// //2.strict equal to
// let c=20;
// let d=20
// console.log(c===d)
// let c1=20;
// let d1=20;
// console.log(c1===d1)
// //3.not equal
// let a1 = 10;
// let b1 = 10;
// console.log(a1 != b1);
//4.strict not equal
// let a2="10";
// let b2="10";
// console.log(a2!==b2)
// //5.greater than 
// let e = 20;
// let f = 10;
// console.log(e > f);
// //6.less than
// let e1=20;
// let f1=10;
// console.log(e1<f1)
// //7.greater than or equal to
// let g=10;
// let h=20;
// console.log(g>=h)
// //8.less than or equal to
// let g1=20;
// let h1=10;
// console.log(h1<=g1)

//logical operators
//1.and
// let age = 25;
// console.log(age < 18 && age < 30);
// //2.or||
// let ages = 45;
// console.log(ages < 18 || ages > 60);
// //3.not
// let isLoggedIn = true;
// console.log(!isLoggedIn);

// // increment operator
// let a=10;
// a++;
// console.log(a)

// //decremnt
// let b=20;
// b--
// console.log(b)

// //terinary operator
// let age = 18;
// let result = age >= 18 ? "Eligible" : "Not Eligible";
// console.log(result);


//conditional Statements

//1.if
let age = 15;
if (age >= 18) {
    console.log("You are eligible to vote");
}
//2.if else
    let age1=5;
if(age1>=35){
    console.log("you are passed ");
}
else{
    console.log("you are fail");
}
//3.if elseif else 
    let marks =30;
if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 80) {
    console.log("Grade B");
} else if (marks >= 70) {
    console.log("Grade C");
} else if (marks >= 35) {
    console.log("Pass");
} else {
    console.log("Fail");
}
