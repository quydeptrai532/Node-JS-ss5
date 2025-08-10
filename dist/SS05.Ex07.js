class MyBook {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getInfo() {
        return `ID: ${this.id}, Tiêu đề: ${this.title}, Tác giả: ${this.author}`;
    }
    updateInfo(newTitle, newAuthor) {
        this.title = newTitle;
        this.author = newAuthor;
    }
}
class MyLibrary {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
        }
        else {
            console.log("Danh sách sách trong thư viện:");
            this.books.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getInfo()}`);
            });
        }
    }
    updateBookById(id, newTitle, newAuthor) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(newTitle, newAuthor);
            console.log(`✅ Đã cập nhật sách ID ${id} thành công.`);
        }
        else {
            console.log(`❌ Không tìm thấy sách có ID ${id}.`);
        }
    }
}
function main() {
    // Tạo 5 quyển sách
    const bookA = new MyBook(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
    const bookB = new MyBook(2, "Lão Hạc", "Nam Cao");
    const bookC = new MyBook(3, "Tắt Đèn", "Ngô Tất Tố");
    const bookD = new MyBook(4, "Chiếc Thuyền Ngoài Xa", "Nguyễn Minh Châu");
    const bookE = new MyBook(5, "Nhật Ký Trong Tù", "Hồ Chí Minh");
    // Tạo thư viện
    const myLib = new MyLibrary();
    // Thêm sách vào thư viện
    myLib.addBook(bookA);
    myLib.addBook(bookB);
    myLib.addBook(bookC);
    myLib.addBook(bookD);
    myLib.addBook(bookE);
    // In danh sách ban đầu
    console.log("📚 Danh sách ban đầu:");
    myLib.viewBooks();
    // Sửa thông tin sách có id = 3
    myLib.updateBookById(3, "Tắt Đèn (Bản Mới)", "Ngô Tất Tố (Biên Tập)");
    // In lại danh sách sau khi sửa
    console.log("\n📚 Danh sách sau khi sửa:");
    myLib.viewBooks();
}
main();
