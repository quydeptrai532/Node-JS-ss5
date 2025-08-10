class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    // Getter & Setter cho width
    getWidth() {
        return this.width;
    }
    setWidth(width) {
        this.width = width;
    }
    // Getter & Setter cho height
    getHeight() {
        return this.height;
    }
    setHeight(height) {
        this.height = height;
    }
    // Tính diện tích
    getArea() {
        return this.width * this.height;
    }
    // Tính chu vi
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}
// Khởi tạo đối tượng
const rect = new Rectangle(5, 10);
// In thông tin ban đầu
console.log("Chiều rộng:", rect.getWidth());
console.log("Chiều dài:", rect.getHeight());
console.log("Chu vi:", rect.getPerimeter());
console.log("Diện tích:", rect.getArea());
// Cập nhật kích thước
rect.setWidth(8);
rect.setHeight(12);
// In thông tin sau khi cập nhật
console.log("\nSau khi cập nhật:");
console.log("Chiều rộng:", rect.getWidth());
console.log("Chiều dài:", rect.getHeight());
console.log("Chu vi:", rect.getPerimeter());
console.log("Diện tích:", rect.getArea());
