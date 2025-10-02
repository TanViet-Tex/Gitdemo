// Number type
var a = 1; 

// String type
var b = 'tan viet';
// Boolean type

var isSuccess = true;

// undefined type

var age;

// null type
var isNull = null;

// symbol type 
var id = Symbol('id');


// function type

var myfunction = function() {
    alert('chao cac ban');
}

var my0bject = { 
    age : 18,
    Name : 'tan viet',
    adress : '12 van sinh'

}
var myArray = [
    '18',
    'Name : tan viet',
    'adress : 12 van sinh'
]

var pi = 3.14;
var age = 18;

var languages = [
    'javascript',
    'PHP',
    'Ruby',
]

// function ShowMessage() {
//     function ShowMessage2() {
//         console.log('Message2 ');
//     }
//     ShowMessage2();



function Showmessage() { 
    console.log('Declaration Function');
}
var ShowMessage2 = function() {
    console.log('Expresstion Function');

}

var myInfo = {
    name: 'tan viet',
    age: 21,
    address: 'Ho chi minh'  
};
myInfo.email = 'tanviet3105@gmail.com';

function User(firstName, lastName, avatar) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.avatar = avatar;
}

var user1 = new User('son dang', 'thay', 'avatar');
var user = new User('tan', 'viet', 'avatar');


// var date = 6;

// if (date === 2) {
//     console.log('Hôm nay là thứ 2 ');
// } else if (date === 3) {
//     console.log('Hôm Nay là thứ 3 ');
// } else if (date === 4) {
//     console.log('Hôm Nay Là Thứ 4');
// } else if (date > 4) {
//     console.log('khong biet thu may het')
// }

// var date = new Date();
// var month = date.getMonth();
// var year = date.getFullYear();
// var day = date.getDate();
// console.log(`${day}/${month}/${year}`);

// var date = 6;

// switch(date) {
//     case 2:
//         console.log('Hom Nay La Thu 2');
//         break;
//     case 3:
//         console.log('Hom Nay La Thu 3');
//         break;
//     case 4:
//         console.log('Hom Nay La Thu 4');
//         break;
//     case 5:
//         console.log('Hom Nay La Thu 5');
//         break;
//     default:
//         console.log('het roi do')
    
// }
// dùng if else: < > !== toán tử 
// còn switch thì lớn hơn 3 case thì dùng \

// var course = {
//     Name: 'javaScript',
//     Coin: 2 
// }

// if (course.Coin > 0) {
//     console.log(`${course.Name} ${course.Coin} Coins`);
// } else {
//     console.log(`${course.Name} Mien Phi`);
// }

//  var result = course.Coin > 0 ? `${course.Name} ${course.Coin} Coins`:`${course.Name} mien phi `;
//     console.log(result);


// for (var i = 1; i <= 200;  i++) {
//     console.log(i)
    
// }

// var myArray = [
//     'con kien',
//     'con meo',
//     'con cun',
//     'con tho',
//     'con su tu',
//     'con cua',
// ]

// var arrayleng = myArray.length;
// for (var i = 0; i< arrayleng; i++) {
//     console.log(myArray[i]);
// }
// var: có thể khai báo lại
var x = 10;
var x = 20; 
console.log("var:", x); // 20

// let: không được khai báo lại trong cùng scope
let y = 10;
// let y = 20; ❌ báo lỗi
y = 20; // ✔ gán lại được
console.log("let:", y); // 20

// const: không được khai báo lại, không gán lại
const z = 10;
// z = 20; ❌ báo lỗi
console.log("const:", z); // 10

// Nhưng với object/array thì vẫn chỉnh được bên trong
const arr = [1, 2, 3];
arr.push(4); 
console.log("const array:", arr); // [1,2,3,4]
