//Symbol: tạo ra giá trị “duy nhất” (unique).

let a = Symbol('HaiTT ');
let b = Symbol('HaiTT');
console.log(a == b);

const Ojb = {

}
Ojb[a] = 'codeviet';
Ojb[b] = 'viet danh code';

console.log(Ojb[a]);
console.log(Ojb[b] );

//Set: lưu dữ liệu không trùng lặp.
const set = new Set();

set.add(1);
set.add(2);
set.add(3);
set.add(4);
set.add(2);
set.add('haitt');
set.add('codeviet');


console.log(set.size);
let sett = new Set([1,1,2,2,5,3]);

console.log(set);



// Map: lưu dữ liệu dưới dạng key–value (giống object nhưng key có thể là bất kỳ kiểu dữ liệu).

let map = new Map();
map.set("name", "Viet");
m"ap.set(1, One");
console.log(map.get("name")); // Viet
console.log(map.get(1));      // One

