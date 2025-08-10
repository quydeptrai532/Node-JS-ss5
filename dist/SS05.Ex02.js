class Student {
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    display() {
        console.log(`ID: ${this.id}, Tuổi: ${this.age}, Email: ${this.email}`);
    }
}
// Khai báo mảng sinh viên
let students = [];
// Tạo và thêm sinh viên vào mảng
students.push(new Student(1, 20, "sv1@example.com"));
students.push(new Student(2, 21, "sv2@example.com"));
students.push(new Student(3, 19, "sv3@example.com"));
// Duyệt mảng và in thông tin
for (let student of students) {
    student.display();
}
