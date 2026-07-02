package com.library;

import com.library.service.BookService;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class LibraryManagementApplication {

    public static void main(String[] args) {
        System.out.println("--- Starting Spring IoC Container ---");

        ApplicationContext context =
                new ClassPathXmlApplicationContext("applicationContext.xml");

        System.out.println("--- Spring Context Loaded Successfully ---");

        BookService service = context.getBean("bookService", BookService.class);
        service.displayService();
    }
}
