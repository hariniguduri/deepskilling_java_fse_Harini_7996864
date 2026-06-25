import java.util.HashMap;

public class Inventory {

    private HashMap<Integer, Product> products = new HashMap<>();

    // Add Product
    public void addProduct(Product product) {
        products.put(product.getProductId(), product);
    }

    // Update Product
    public void updateProduct(int id, String name, int quantity, double price) {

        Product product = products.get(id);

        if (product != null) {
            product.setProductName(name);
            product.setQuantity(quantity);
            product.setPrice(price);
        }
    }

    // Delete Product
    public void deleteProduct(int id) {
        products.remove(id);
    }

    // Display Products
    public void displayProducts() {

        for (Product product : products.values()) {
            System.out.println(product);
        }

    }

}