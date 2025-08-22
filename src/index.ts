// 기본 타입 (string, number, boolean, null, any) 실습 코드 작성

// string
let names: string;
names = '현서';
console.log(`안녕하세요, ${names}님`)


//number
let age: number;
age = 72;
console.log("age:", age);


// boolean
let gender: boolean = true;
console.log("gender:", gender);


//null
let myNull: null = null;
console.log("null:", myNull);


// any
let birthday: any;
birthday = 20021109;
console.log("생일 number:", birthday);

// any값 변경
birthday = "1998-07-26";
console.log("생일 string:", birthday)