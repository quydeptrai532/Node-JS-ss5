class Animal {
    private name: string;
    protected age: number;
    public species: string;

    constructor(name: string, age: number, species: string) {
        this.name = name;
        this.age = age;
        this.species = species;
    }

    // Getter và Setter cho name
    public getName(): string {
        return this.name;
    }
    public setName(name: string): void {
        this.name = name;
    }

    // Getter và Setter cho age
    public getAge(): number {
        return this.age;
    }
    public setAge(age: number): void {
        this.age = age;
    }

    // Phương thức speak mặc định
    public speak(): void {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    public breed: string;

    constructor(name: string, age: number, breed: string) {
        super(name, age, "Dog");
        this.breed = breed;
    }

    // Ghi đè phương thức speak
    public speak(): void {
        console.log("Woof");
    }
}

class Cat extends Animal {
    public breed: string;

    constructor(name: string, age: number, breed: string) {
        super(name, age, "Cat");
        this.breed = breed;
    }

    // Ghi đè phương thức speak
    public speak(): void {
        console.log("Meow");
    }
}

class Rabbit extends Animal {
    public breed: string;

    constructor(name: string, age: number, breed: string) {
        super(name, age, "Rabbit");
        this.breed = breed;
    }

    // Ghi đè phương thức speak
    public speak(): void {
        console.log("Squeak");
    }
}

// Tạo các đối tượng
const dog = new Dog("Buddy", 3, "Golden Retriever");
const cat = new Cat("Kitty", 2, "Siamese");
const rabbit = new Rabbit("Thumper", 1, "Netherland Dwarf");

// Hiển thị thông tin
function showAnimalInfo(animal: Animal & { breed: string }) {
    console.log(`Name: ${animal.getName()}`);
    console.log(`Age: ${animal.getAge()}`);
    console.log(`Species: ${animal.species}`);
    console.log(`Breed: ${animal.breed}`);
    animal.speak();
    console.log("-----");
}

showAnimalInfo(dog);
showAnimalInfo(cat);
showAnimalInfo(rabbit);

// Cập nhật thông tin
dog.setAge(4);
cat.breed = "Maine Coon";
console.log("Sau khi cập nhật:");
showAnimalInfo(dog);
showAnimalInfo(cat);
