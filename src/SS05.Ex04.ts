class VehicleNew {
    public name: string;
    protected year: number;
    private company: string;
    readonly id: number;

    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    public printInfo(): void {
        console.log(`ID: ${this.id}, Tên: ${this.name}, Năm: ${this.year}, Hãng: ${this.company}`);
    }
}

const myVehicle = new VehicleNew(101, "Camry", 2020, "Toyota");
myVehicle.printInfo();
