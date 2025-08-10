class Book {
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    public getInfo(): string {
        return `Tiêu đề: ${this.title}, Tác giả: ${this.author}`;
    }
}

class Library {
    private books: Book[] = [];

    // Thêm sách vào thư viện
    public addBook(book: Book): void {
        this.books.push(book);
    }

    // Xem danh sách sách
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
}

// Tạo 5 quyển sách
const book1 = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
const book2 = new Book("Lão Hạc", "Nam Cao");
const book3 = new Book("Tắt Đèn", "Ngô Tất Tố");
const book4 = new Book("Chiếc Thuyền Ngoài Xa", "Nguyễn Minh Châu");
const book5 = new Book("Nhật Ký Trong Tù", "Hồ Chí Minh");

// Tạo thư viện
const myLibrary = new Library();

// Thêm sách vào thư viện
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);

// Xem danh sách sách
myLibrary.viewBooks();
