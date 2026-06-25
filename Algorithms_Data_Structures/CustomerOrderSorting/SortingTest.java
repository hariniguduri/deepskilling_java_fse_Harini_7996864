public class SortingTest {

    public static void main(String[] args) {

        Order[] orders = {
                new Order(101, "Harini", 4500),
                new Order(102, "Priya", 2500),
                new Order(103, "Rahul", 7000),
                new Order(104, "Anil", 3500)
        };

        System.out.println("Bubble Sort:");

        SortingOperations.bubbleSort(orders);
        SortingOperations.displayOrders(orders);

        System.out.println();

        Order[] orders2 = {
                new Order(101, "Harini", 4500),
                new Order(102, "Priya", 2500),
                new Order(103, "Rahul", 7000),
                new Order(104, "Anil", 3500)
        };

        System.out.println("Quick Sort:");

        SortingOperations.quickSort(orders2, 0, orders2.length - 1);
        SortingOperations.displayOrders(orders2);

    }

}