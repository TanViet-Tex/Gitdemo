class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    introduce() {
        console.log(`tôi là ${this.name} ${this.age} tuổi`);
    }
}
class Student extends Person {
    constructor(name, age, diem){
        super(name, age);
        this.diem = diem;
    }
    study(){
        console.log(`${this.name} dat ${this.diem}`)
    }
}
class Dortor extends Person{
    constructor(name, age, luong ){
        super(name, age);
        this.luong = luong;
    }
    luongg(){
        console.log(`${this.name} co muc luong ${this.luong} VND`)
    }
}
class Teacher extends Person {
    constructor(name, age, sex){
        super(name, age);
        this.sex = sex; 
    }
    sexx(){
        console.log(`${this.name} gioi tinh ${this.sex}`)
    }
}
class Mathteacher extends Teacher{
    constructor(name, age , sex , math, ) {
        super(name, age, sex,);
        this.math = math;
    }
    teaching(){
        console.log(`${this.name}  day mon ${this.math}`);
    }
}

var st1 = new Student('Viet', 22, "9 diem");
st1.introduce();
st1.study();

var st2 = new Dortor('Ngoc', 25, "20.000.000");
st2.introduce();
st2.luongg();

var st3 = new Mathteacher('giang', 23, 'nu',"toan");
st3.introduce();
st3.sexx();
st3.teaching();
