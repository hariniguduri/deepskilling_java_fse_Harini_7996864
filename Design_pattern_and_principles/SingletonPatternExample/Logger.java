public class Logger {

    // Private static instance of Logger
    private static Logger instance;

    // Private constructor
    private Logger() {
    }

    // Public static method to get the instance
    public static Logger getInstance() {
        if (instance == null) {
            instance = new Logger();
        }
        return instance;
    }
}