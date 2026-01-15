const data = [
  {
    id: 1,
    title: "The Lord of the Rings",
    publicationDate: "1954-07-29",
    author: "J. R. R. Tolkien",
    genres: [
      "fantasy",
      "high-fantasy",
      "adventure",
      "fiction",
      "novels",
      "literature",
    ],
    hasMovieAdaptation: true,
    pages: 1216,
    translations: {
      spanish: "El señor de los anillos",
      chinese: "魔戒",
      french: "Le Seigneur des anneaux",
    },
    reviews: {
      goodreads: {
        rating: 4.52,
        ratingsCount: 630994,
        reviewsCount: 13417,
      },
      librarything: {
        rating: 4.53,
        ratingsCount: 47166,
        reviewsCount: 452,
      },
    },
  },
  {
    id: 2,
    title: "The Cyberiad",
    publicationDate: "1965-01-01",
    author: "Stanislaw Lem",
    genres: [
      "science fiction",
      "humor",
      "speculative fiction",
      "short stories",
      "fantasy",
    ],
    hasMovieAdaptation: false,
    pages: 295,
    translations: {},
    reviews: {
      goodreads: {
        rating: 4.16,
        ratingsCount: 11663,
        reviewsCount: 812,
      },
      librarything: {
        rating: 4.13,
        ratingsCount: 2434,
        reviewsCount: 0,
      },
    },
  },
  {
    id: 3,
    title: "Dune",
    publicationDate: "1965-01-01",
    author: "Frank Herbert",
    genres: ["science fiction", "novel", "adventure"],
    hasMovieAdaptation: true,
    pages: 658,
    translations: {
      spanish: "",
    },
    reviews: {
      goodreads: {
        rating: 4.25,
        ratingsCount: 1142893,
        reviewsCount: 49701,
      },
    },
  },
  {
    id: 4,
    title: "Harry Potter and the Philosopher's Stone",
    publicationDate: "1997-06-26",
    author: "J. K. Rowling",
    genres: ["fantasy", "adventure"],
    hasMovieAdaptation: true,
    pages: 223,
    translations: {
      spanish: "Harry Potter y la piedra filosofal",
      korean: "해리 포터와 마법사의 돌",
      bengali: "হ্যারি পটার এন্ড দ্য ফিলোসফার্স স্টোন",
      portuguese: "Harry Potter e a Pedra Filosofal",
    },
    reviews: {
      goodreads: {
        rating: 4.47,
        ratingsCount: 8910059,
        reviewsCount: 140625,
      },
      librarything: {
        rating: 4.29,
        ratingsCount: 120941,
        reviewsCount: 1960,
      },
    },
  },
  {
    id: 5,
    title: "A Game of Thrones",
    publicationDate: "1996-08-01",
    author: "George R. R. Martin",
    genres: ["fantasy", "high-fantasy", "novel", "fantasy fiction"],
    hasMovieAdaptation: true,
    pages: 835,
    translations: {
      korean: "왕좌의 게임",
      polish: "Gra o tron",
      portuguese: "A Guerra dos Tronos",
      spanish: "Juego de tronos",
    },
    reviews: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 2295233,
        reviewsCount: 59058,
      },
      librarything: {
        rating: 4.36,
        ratingsCount: 38358,
        reviewsCount: 1095,
      },
    },
  },
];

/* El fin de la inmutabilidad es que siempre se crearan nuevos objetos, en vez de modificar los existentes */

// Recupera toda la data
function getBooks() {
  return data;
}
  
// Recupera un libro por su ID
function getBook(id) {
  return data.find((d) => d.id === id);
}

console.log(getBooks());
console.log(getBook(2));

// Destructuracion 
// objeto : Variable en donde se quiere almacernar -- esto funciona cuando se quiere almacenar en una variable con diferente nombre al de la propiedad

const book = getBook(1);
const {title, author, genres, pages:numPages} = book
console.log(title);
console.log(author);
console.log(genres);
console.log(numPages);

// Agregar propiedades al objeto de forma inmutable

const extendedBook = {...book, editorial: "Clasicos Roxsil"}
console.log(extendedBook);

// Modificando valor de una propiedad

const udpadtedBook = {...extendedBook, editorial: "Santillana"}
console.log(udpadtedBook);

// Crear un arrow function que reciba el id del libro y devuelva el total de valoraciones (goodreads + librarything)

const getReviews = (id) => {
  const libro = getBook(id);
  const reviews = libro.reviews

  const sumReviews = reviews.goodreads.reviewsCount + reviews.librarything.reviewsCount
  
  return sumReviews
}

console.log(getReviews(1));

// Crear un arreglo con los nombres de los libros 
const bookTitles = getBooks().map(t => t.title)
console.log(bookTitles);

// Crear un arreglo que contenga los libros con mas de 1000 paginas

const longBooks = getBooks().filter(p => p.pages > 1000).map(t => t.title)
console.log(longBooks);
console.log(longBooks.length);

// -------- Operaciones inmutables con arreglos -------- //

const newBook = {
  title: "El Principito",
  author: "Antoine de Saint-Exupéry",
  pages: 500,
  id: 10
}

// Insertar libro

const extendedData = [...data, newBook]
console.log(extendedData);

// Eliminando libro de con ID 5

const deleteBook = extendedData.filter(b => b.id !== 5)
console.log(deleteBook);
console.log(deleteBook.length);

// Modificar titulo de libro con id 10
const newTitle = "Dos dias en la vida"
const updatedData = [
  // Eliminamos el id 10
  ...deleteBook.filter(b => b.id !== 10), 
  {
    // Agregamos el id 10 pero ya con el titulo editado
    ...deleteBook.find(b => b.id === 10), 
    title: newTitle
  }
]

console.log(updatedData);
