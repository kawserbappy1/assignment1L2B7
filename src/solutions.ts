
// Problem 1
function filterEvenNumbers(numbers: number[]): number[] {
    return numbers.filter(num => num % 2 === 0);
}
const numberArray:number[] = [1, 2, 3, 4, 5, 6]
console.log(filterEvenNumbers(numberArray))


// =========================================
// Problem 2
// Reverse String
// =========================================

// function reverseString(text: string): string {
//     return text.split("").reverse().join("");
// }

// // Example
// console.log(reverseString("typescript"));
// // Output: "tpircsepyt"


// // =========================================
// // Problem 3
// // Union Type and Type Guards
// // =========================================

// type StringOrNumber = string | number;

// function checkType(value: StringOrNumber): string {
//     if (typeof value === "string") {
//         return "String";
//     } else {
//         return "Number";
//     }
// }

// // Examples
// console.log(checkType("Hello"));
// // Output: String

// console.log(checkType(42));
// // Output: Number


// // =========================================
// // Problem 4
// // Generic Function with Constraints
// // =========================================

// function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
//     return obj[key];
// }

// // Example
// const user = {
//     id: 1,
//     name: "John Doe",
//     age: 21
// };

// console.log(getProperty(user, "name"));
// // Output: John Doe


// // =========================================
// // Problem 5
// // Interface and Toggle Read Status
// // =========================================

// interface Book {
//     title: string;
//     author: string;
//     publishedYear: number;
// }

// function toggleReadStatus(book: Book): Book & { isRead: boolean } {
//     return {
//         ...book,
//         isRead: true
//     };
// }

// // Example
// const myBook: Book = {
//     title: "TypeScript Guide",
//     author: "Jane Doe",
//     publishedYear: 2024
// };

// console.log(toggleReadStatus(myBook));


// // =========================================
// // Problem 6
// // Class and Inheritance
// // =========================================

// class Person {
//     constructor(
//         public name: string,
//         public age: number
//     ) {}
// }

// class Student extends Person {
//     constructor(
//         name: string,
//         age: number,
//         public grade: string
//     ) {
//         super(name, age);
//     }

//     getDetails(): string {
//         return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
//     }
// }

// // Example
// const student = new Student("Alice", 20, "A");

// console.log(student.getDetails());
// // Output:
// // Name: Alice, Age: 20, Grade: A


// // =========================================
// // Problem 7
// // Array Intersection
// // =========================================

// function getIntersection(arr1: number[], arr2: number[]): number[] {
//     return arr1.filter(num => arr2.includes(num));
// }

// // Example
// console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
// // Output: [3, 4, 5]