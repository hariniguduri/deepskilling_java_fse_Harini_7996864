public class InventoryTest {

    public static void main(String[] args) {

        Inventory inventory = new Inventory();

        inventory.addProduct(new Product(101, "Laptop", 10, 50000));
        inventory.addProduct(new Product(102, "Mouse", 50, 500));

        System.out.println("Products after adding:");
        inventory.displayProducts();

        inventory.updateProduct(101, "Laptop", 15, 52000);

        System.out.println();
        System.out.println("Products after updating:");
        inventory.displayProducts();

        inventory.deleteProduct(102);

        System.out.println();
        System.out.println("Products after deleting:");
        inventory.displayProducts();

    }

}