class Rectangle {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    // Getter & Setter cho width
    public getWidth(): number {
        return this.width;
    }
    public setWidth(width: number): void {
        this.width = width;
    }

    // Getter & Setter cho height
    public getHeight(): number {
        return this.height;
    }
    public setHeight(height: number): void {
        this.height = height;
    }

    // Tính diện tích
    public getArea(): number {
        return this.width * this.height;
    }

    // Tính chu vi
    public getPerimeter(): number {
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
