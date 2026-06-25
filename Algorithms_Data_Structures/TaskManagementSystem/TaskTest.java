public class TaskTest {

    public static void main(String[] args) {

        TaskManagement taskManagement = new TaskManagement();

        taskManagement.addTask(101, "Design Database", "Pending");
        taskManagement.addTask(102, "Develop Login Page", "In Progress");
        taskManagement.addTask(103, "Testing", "Pending");

        System.out.println("Task List:");
        taskManagement.traverseTasks();

        System.out.println("Search Task:");
        taskManagement.searchTask(102);

        taskManagement.deleteTask(102);

        System.out.println();

        System.out.println("After Deleting Task:");
        taskManagement.traverseTasks();

    }

}