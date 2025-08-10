class Employee {
    public name: string;       // public: truy cập mọi nơi
    protected company: string; // protected: truy cập trong class và class con
    private phone: string;     // private: chỉ truy cập trong class

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    public printInfo(): void {
        console.log(`Tên: ${this.name}, Công ty: ${this.company}, SĐT: ${this.phone}`);
    }
}

// Tạo đối tượng từ lớp Employee
const emp = new Employee("Nguyễn Văn A", "ABC Corp", "0123456789");

// Gọi phương thức in thông tin
emp.printInfo();
