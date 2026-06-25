public class EmployeeTest {

    public static void main(String[] args) {

        EmployeeManagement management = new EmployeeManagement(10);

        management.addEmployee(new Employee(101, "Harini", "Developer", 50000));
        management.addEmployee(new Employee(102, "Priya", "Tester", 40000));
        management.addEmployee(new Employee(103, "Rahul", "Manager", 70000));

        System.out.println("Employee List:");
        management.traverseEmployees();

        System.out.println();

        System.out.println("Search Result:");
        System.out.println(management.searchEmployee(102));

        System.out.println();

        management.deleteEmployee(102);

        System.out.println("After Deleting Employee:");
        management.traverseEmployees();

    }

}