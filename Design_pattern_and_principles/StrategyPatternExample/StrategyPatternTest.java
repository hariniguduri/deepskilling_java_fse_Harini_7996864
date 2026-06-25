public class StrategyPatternTest {

    public static void main(String[] args) {

        PaymentContext payment;

        payment = new PaymentContext(new CreditCardPayment());
        payment.executePayment(1500);

        payment = new PaymentContext(new PayPalPayment());
        payment.executePayment(2500);

    }

}