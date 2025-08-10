class Vehicle {
    name: string;
    year: number;
    company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }

    displayInfo(): void {
        console.log(`Tên: ${this.name}, Năm sản xuất: ${this.year}, Hãng xe: ${this.company}`);
    }
}

// Tạo 2 đối tượng từ lớp Vehicle
const vehicle1 = new Vehicle("Camry", 2020, "Toyota");
const vehicle2 = new Vehicle("Civic", 2022, "Honda");

// In thông tin
vehicle1.displayInfo();
vehicle2.displayInfo();
