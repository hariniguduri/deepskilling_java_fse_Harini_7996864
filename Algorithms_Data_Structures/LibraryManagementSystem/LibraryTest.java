public class LibraryTest {

    public static void main(String[] args) {

        // Books are sorted by title
        Book[] books = {
                new Book(101, "C Programming", "Dennis Ritchie"),
                new Book(102, "Data Structures", "Mark Allen"),
                new Book(103, "Java Programming", "James Gosling"),
                new Book(104, "Python Basics", "Guido van Rossum")
        };

        System.out.println("Linear Search Result:");
        Book book1 = LibrarySearch.linearSearch(books, "Java Programming");
        System.out.println(book1);

        System.out.println();

        System.out.println("Binary Search Result:");
        Book book2 = LibrarySearch.binarySearch(books, "Java Programming");
        System.out.println(book2);

    }

}