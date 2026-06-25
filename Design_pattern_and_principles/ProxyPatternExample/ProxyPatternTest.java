public class ProxyPatternTest {

    public static void main(String[] args) {

        Image image = new ProxyImage("photo.jpg");

        image.display();

        System.out.println();

        image.display();

    }

}