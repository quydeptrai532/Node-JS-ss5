class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Tên: ${this.name}, Công ty: ${this.company}, SĐT: ${this.phone}`);
    }
}
// Tạo đối tượng từ lớp Employee
const emp = new Employee("Nguyễn Văn A", "ABC Corp", "0123456789");
// Gọi phương thức in thông tin
emp.printInfo();
