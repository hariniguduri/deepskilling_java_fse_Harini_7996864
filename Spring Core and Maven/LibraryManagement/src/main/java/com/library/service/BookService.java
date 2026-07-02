package com.library.service;

import com.library.repository.BookRepository;

public class BookService {

    private BookRepository repository;

    public BookService() {
        System.out.println("BookService Constructor Called");
    }

    // Constructor injection
    public BookService(BookRepository repository) {
        this.repository = repository;
        System.out.println("Constructor Injection Executed!");
    }

    // Setter injection (required for Exercise 2 & 7)
    public void setRepository(BookRepository repository) {
        this.repository = repository;
        System.out.println("Setter Injection Executed!");
    }

    public void displayService() {
        System.out.println("Book Service is Working");
        repository.displayRepository();
    }
}