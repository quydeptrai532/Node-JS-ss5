class Book9 {
    private id: number;
    private title: string;
    private author: string;
    private year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }

    public getId(): number {
        return this.id;
    }

    public getInfo(): string {
        return `ID: ${this.id}, Tiêu đề: ${this.title}, Tác giả: ${this.author}, Năm xuất bản: ${this.year}`;
    }

    public updateInfo(newTitle: string, newAuthor: string, newYear: number): void {
        this.title = newTitle;
        this.author = newAuthor;
        this.year = newYear;
    }
}

class Library9 {
    private books: Book9[] = [];

    public addBook(book: Book9): void {
        this.books.push(book);
    }

    public viewBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
        } else {
            console.log("Danh sách sách trong thư viện:");
            this.books.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getInfo()}`);
            });
        }
    }

    public updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(newTitle, newAuthor, newYear);
            console.log(`✅ Đã cập nhật sách ID ${id} thành công.`);
        } else {
            console.log(`❌ Không tìm thấy sách có ID ${id}.`);
        }
    }

    public deleteBookById(id: number): void {
        const index = this.books.findIndex(b => b.getId() === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            console.log(`✅ Đã xóa sách có ID ${id}.`);
        } else {
            console.log(`❌ Không tìm thấy sách có ID ${id} để xóa.`);
        }
    }
}

function main9() {
    const book1 = new Book9(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1941);
    const book2 = new Book9(2, "Lão Hạc", "Nam Cao", 1943);
    const book3 = new Book9(3, "Tắt Đèn", "Ngô Tất Tố", 1939);
    const book4 = new Book9(4, "Chiếc Thuyền Ngoài Xa", "Nguyễn Minh Châu", 1987);
    const book5 = new Book9(5, "Nhật Ký Trong Tù", "Hồ Chí Minh", 1942);

    const myLibrary = new Library9();

    myLibrary.addBook(book1);
    myLibrary.addBook(book2);
    myLibrary.addBook(book3);
    myLibrary.addBook(book4);
    myLibrary.addBook(book5);

    console.log("📚 Danh sách ban đầu:");
    myLibrary.viewBooks();

    // Cập nhật sách ID 3
    myLibrary.updateBookById(3, "Tắt Đèn (Bản Mới)", "Ngô Tất Tố (Biên Tập)", 1940);

    console.log("\n📚 Danh sách sau khi sửa:");
    myLibrary.viewBooks();

    // Xóa sách ID 2
    myLibrary.deleteBookById(2);

    console.log("\n📚 Danh sách sau khi xóa sách ID 2:");
    myLibrary.viewBooks();

    // Thử xóa sách không tồn tại
    myLibrary.deleteBookById(10);
}

main9();
