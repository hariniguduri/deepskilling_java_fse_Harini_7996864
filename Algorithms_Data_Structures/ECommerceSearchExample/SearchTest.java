public class SearchTest {

    public static void main(String[] args) {

        Product[] products = {
                new Product(101, "Laptop", "Electronics"),
                new Product(102, "Mouse", "Electronics"),
                new Product(103, "Shoes", "Fashion"),
                new Product(104, "Book", "Education"),
                new Product(105, "Phone", "Electronics")
        };

        System.out.println("Linear Search Result:");
        Product p1 = SearchOperations.linearSearch(products, 103);
        System.out.println(p1);

        System.out.println();

        System.out.println("Binary Search Result:");
        Product p2 = SearchOperations.binarySearch(products, 103);
        System.out.println(p2);

    }

}