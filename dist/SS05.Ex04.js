class VehicleNew {
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log(`ID: ${this.id}, Tên: ${this.name}, Năm: ${this.year}, Hãng: ${this.company}`);
    }
}
const myVehicle = new VehicleNew(101, "Camry", 2020, "Toyota");
myVehicle.printInfo();
