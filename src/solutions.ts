// Problem-1

function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter((num) => num % 2 === 0);
}
const result = filterEvenNumbers([1, 2, 3, 4, 5]);
console.log(result);

// Problem-2

function reverseString(input: string): string {
  return input.split('').reverse().join('');
}

const output = reverseString('TypeScript');

console.log(output);

// Problem-3

type StringOrNumber = string | number;
function checkType(value: StringOrNumber): string {
  if (typeof value === 'string') {
    return 'String';
  } else {
    return 'Number';
  }
}

const result1 = checkType('TypeScript');
const result2 = checkType(1234);

console.log(result1, result2);

// Problem-4

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = {
  id: 1,
  name: 'John Doe',
  age: 21,
};

// I did this to test my own skills a bit.

const result3 = {
  name: getProperty(user, 'name'),
  age: getProperty(user, 'age'),
  id: getProperty(user, 'id'),
};

console.log(result3);

// Problem - 5;

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(book: Book) {
  return {
    ...book,
    isRead: true,
  };
}

const myBook: Book = {
  title: 'Are you awake, mother of Babu?',
  author: 'Father of Babu',
  publishedYear: 2024,
};

const result4 = toggleReadStatus(myBook);
console.log(result4);

// Problem-6

class Person {
  constructor(
    public name: string,
    public age: number
  ) {}
}

class Student extends Person {
  constructor(
    public name: string,
    public age: number,
    public grade: string
  ) {
    super(name, age);
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

const studentInfo = new Student('Sohel', 25, 'A+');

const studentInfoResult = studentInfo.getDetails();
console.log(studentInfoResult);

// Problem - 7

function getIntersection(arr1: number[], arr2: number[]): number[] {
  return arr1.filter((num) => arr2.includes(num));
}

const result6 = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);
console.log(result6);
