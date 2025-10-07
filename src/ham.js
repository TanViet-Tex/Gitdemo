// tinh tich cua binh phuong mot so Arrow function
const tich = (a) =>  {
    return a * a ;
}

console.log(tich(2));
console.log(tich(4));
//template string In ra: "Sản phẩm Laptop có giá 15 triệu" bằng template string (dùng biến product, price).

const name = 'laptop';
const gia = '15 trieu';
const soLuong = 2

console.log(`san pham ${name} co gia tri ${gia} so luong ${soLuong}`  );
// destructuring  Tạo object car = { brand: "Toyota", year: 2020 }, lấy brand ra bằng destructuring.

const user = {name1 : 'viet' , age : 15};
const {name1 , age} = user ; 

console.log(name1, age);

const car = { brand : 'toyota', year : 2025};
const {brand, year} = car;

console.log(brand, year);
// rest gom du lieu , spread rai du lieu 

const spread = ['viet' , 'dung', 'hoang'];
const spread1 = [...spread,'hung' , 'ngoc'];

console.log(spread1);

// Rest
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3)); // 6




