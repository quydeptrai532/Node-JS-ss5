class Book8 {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    public getId(): number {
        return this.id;
    }

    public getInfo(): string {
        return `ID: ${this.id}, Tiêu đề: ${this.title}, Tác giả: ${this.author}`;
    }

    public updateInfo(newTitle: string, newAuthor: string): void {
        this.title = newTitle;
        this.author = newAuthor;
    }
}

class Library8 {
    private books: Book8[] = [];

    public addBook(book: Book8): void {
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

    public updateBookById(id: number, newTitle: string, newAuthor: string): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(newTitle, newAuthor);
            console.log(`✅ Đã cập nhật sách ID ${id} thành công.`);
        } else {
            console.log(`❌ Không tìm thấy sách có ID ${id}.`);
        }
    }

    public searchBooksByTitle(searchTitle: string): void {
        const foundBooks = this.books.filter(book =>
            book.getInfo().toLowerCase().includes(searchTitle.toLowerCase())
        );

        if (foundBooks.length === 0) {
            console.log(`Không tìm thấy sách nào với tiêu đề chứa: "${searchTitle}"`);
        } else {
            console.log(`Tìm thấy ${foundBooks.length} sách với tiêu đề chứa: "${searchTitle}":`);
            foundBooks.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getInfo()}`);
            });
        }
    }
}

function main8() {
    const book1 = new Book8(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
    const book2 = new Book8(2, "Lão Hạc", "Nam Cao");
    const book3 = new Book8(3, "Tắt Đèn", "Ngô Tất Tố");
    const book4 = new Book8(4, "Chiếc Thuyền Ngoài Xa", "Nguyễn Minh Châu");
    const book5 = new Book8(5, "Nhật Ký Trong Tù", "Hồ Chí Minh");

    const myLibrary = new Library8();

    myLibrary.addBook(book1);
    myLibrary.addBook(book2);
    myLibrary.addBook(book3);
    myLibrary.addBook(book4);
    myLibrary.addBook(book5);

    console.log("📚 Danh sách ban đầu:");
    myLibrary.viewBooks();

    myLibrary.updateBookById(3, "Tắt Đèn (Bản Mới)", "Ngô Tất Tố (Biên Tập)");

    console.log("\n📚 Danh sách sau khi sửa:");
    myLibrary.viewBooks();

    console.log("\n🔍 Tìm kiếm sách theo tiêu đề 'Tắt':");
    myLibrary.searchBooksByTitle("Tắt");

    console.log("\n🔍 Tìm kiếm sách theo tiêu đề 'Phiêu':");
    myLibrary.searchBooksByTitle("Phiêu");

    console.log("\n🔍 Tìm kiếm sách theo tiêu đề 'Không có':");
    myLibrary.searchBooksByTitle("Không có");
}

main8();
