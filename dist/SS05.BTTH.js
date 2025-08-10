class Animal {
    constructor(name, age, species) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    // Getter và Setter cho name
    getName() {
        return this.name;
    }
    setName(name) {
        this.name = name;
    }
    // Getter và Setter cho age
    getAge() {
        return this.age;
    }
    setAge(age) {
        this.age = age;
    }
    // Phương thức speak mặc định
    speak() {
        console.log("Animal makes a sound");
    }
}
class Dog extends Animal {
    constructor(name, age, breed) {
        super(name, age, "Dog");
        this.breed = breed;
    }
    // Ghi đè phương thức speak
    speak() {
        console.log("Woof");
    }
}
class Cat extends Animal {
    constructor(name, age, breed) {
        super(name, age, "Cat");
        this.breed = breed;
    }
    // Ghi đè phương thức speak
    speak() {
        console.log("Meow");
    }
}
class Rabbit extends Animal {
    constructor(name, age, breed) {
        super(name, age, "Rabbit");
        this.breed = breed;
    }
    // Ghi đè phương thức speak
    speak() {
        console.log("Squeak");
    }
}
// Tạo các đối tượng
const dog = new Dog("Buddy", 3, "Golden Retriever");
const cat = new Cat("Kitty", 2, "Siamese");
const rabbit = new Rabbit("Thumper", 1, "Netherland Dwarf");
// Hiển thị thông tin
function showAnimalInfo(animal) {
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
