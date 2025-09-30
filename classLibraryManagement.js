// Реализуйте метод hasBook(title), который будет проверять наличие книги в библиотеке и возвращать true или false в зависимости от того, есть ли такая книга в списке или нет.

class LibraryManagement {
    #booksList = [];

    constructor(booksArray) {
        let titleArray = [];
        booksArray.forEach(element => {
            titleArray.push(element.title);
        });
        const setTitleFromArray = new Set(titleArray);  
        try {
            if (setTitleFromArray.size === titleArray.length) {
                this.#booksList = booksArray;
            } else {
                throw new Error("В массиве книг есть дубликаты");
                
            }
        } catch (error) {
            console.log(error.message);
        }
    }
// Возвращает список книг из библиотеки
    get getAllBooks () {
        return this.#booksList;
    }

// Добавление книги в массив книг (библиотеку)
    addBook(book) {
        this.#booksList.forEach(element => {
            if (element.title === book.title) {
                throw new Error("Книга с таким название уже добавлена в библиотеку");
            }
        });
        this.#booksList.push(book);
    }

// Удаление книги по названию
    removeBook(titleToDelete) {
        let flag = false;
        this.#booksList.forEach((element, index) => {
            if (element.title === titleToDelete) {
                this.#booksList.splice(index, 1);
                flag = true;
            }
        });
        if (flag === false) {
            throw new Error("Книга с таким названием Не найдена");
        }
    }

// Проверка наличия книги в библиотеке
    hasBook(titleToFind) {
        let flag = false;
        this.#booksList.forEach((element) => {
            if (element.title === titleToFind) {
                flag = true;
            }
        });
        if (flag === false) {
            return false;
        } else {
            return true;
        }
    }
}
// Класс книга
class Book {
    title = '';
    author = '';
    price = '';

    constructor(title, author, price) {
        this.title = title;
        this.author = author;
        this.price = price;    
    }
}
// инициализируем книги
const book1 = new Book('Властелин колец', 'Дж. Р. Р. Толкин', 500);
const book2 = new Book('Гарри Поттер и философский камень', 'Дж. К. Роулинг', 300);
const book3 = new Book('1984', 'Джордж Оруэлл', 600);
const book4 = new Book('Робинзон Крузо', 'Даниэль Дефо', 800);
const book5 = new Book('Робинзон Крузо', 'Даниэль Дефо', 800);

// добавляем их в массив
let arrayBooks = [];
    arrayBooks.push(book1);
    arrayBooks.push(book2);
    arrayBooks.push(book3);

// 1) Создаем класс экземпляр класса библиотеки и добавляем в него массив с объектами книг
const library = new LibraryManagement(arrayBooks);
console.log(library); // => LibraryManagement {#booksList: Array(3)}

// 2) Проверка геттера
    console.log(library.getAllBooks); // (3) [Book, Book, Book]

// 3) Проверка наличия книги по названию
    const check = library.hasBook('1984');
    console.log(check); // true

// 4) Добавление
    library.addBook(book4);
    console.log(library); // LibraryManagement {#booksList: Array(4)}
    // library.addBook(book5); // Uncaught Error: Книга с таким название уже добавлена в библиотеку

// 5) Удаление 
    library.removeBook('Робинзон Крузо');
    console.log(library); //  {#booksList: Array(3)}

    
            

