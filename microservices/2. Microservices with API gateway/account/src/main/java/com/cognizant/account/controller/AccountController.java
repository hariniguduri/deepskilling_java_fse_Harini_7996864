package com.cognizant.account.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

/**
 * REST Controller for Account Microservice.
 *
 * Exposes an endpoint to retrieve account details by account number.
 * This is a dummy implementation without any database connectivity,
 * demonstrating the microservice concept with a static response.
 */
@RestController
@RequestMapping("/accounts")
public class AccountController {

    /**
     * GET /accounts/{number}
     * Returns dummy account details for the given account number.
     *
     * @param number the account number from the URL path
     * @return a Map representing account details (number, type, balance)
     */
    @GetMapping("/{number}")
    public Map<String, Object> getAccountDetails(@PathVariable String number) {
        // Dummy response — no database connectivity
        Map<String, Object> account = new HashMap<>();
        account.put("number", number);
        account.put("type", "savings");
        account.put("balance", 234343);
        return account;
    }
}
