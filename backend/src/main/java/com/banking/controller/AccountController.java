package com.banking.controller;

import com.banking.model.Transaction;
import com.banking.model.User;
import com.banking.service.AccountService;
import com.banking.service.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/account")
@CrossOrigin(origins = "http://localhost:3000")
public class AccountController {

    @Autowired
    private AccountService accountService;

    @Autowired
    private JwtService jwtService;

    private String extractUsername(String authHeader) {
        String token = authHeader.substring(7);
        return jwtService.extractUsername(token);
    }

    @GetMapping("/balance")
    public ResponseEntity<?> getBalance(@RequestHeader("Authorization") String auth) {
        String username = extractUsername(auth);
        User user = accountService.getUserByUsername(username);
        return ResponseEntity.ok(Map.of(
            "balance", user.getBalance(),
            "accountNumber", user.getAccountNumber(),
            "fullName", user.getFullName()
        ));
    }

    @PostMapping("/transfer")
    public ResponseEntity<?> transfer(@RequestHeader("Authorization") String auth,
                                       @RequestBody Map<String, Object> request) {
        try {
            String username = extractUsername(auth);
            String toAccount = (String) request.get("toAccount");
            BigDecimal amount = new BigDecimal(request.get("amount").toString());
            Transaction txn = accountService.transfer(username, toAccount, amount);
            return ResponseEntity.ok(Map.of("message", "Transfer successful", "transactionId", txn.getId()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/recharge")
    public ResponseEntity<?> recharge(@RequestHeader("Authorization") String auth,
                                       @RequestBody Map<String, Object> request) {
        try {
            String username = extractUsername(auth);
            String phoneNumber = (String) request.get("phoneNumber");
            BigDecimal amount = new BigDecimal(request.get("amount").toString());
            Transaction txn = accountService.mobileRecharge(username, phoneNumber, amount);
            return ResponseEntity.ok(Map.of("message", "Recharge successful", "transactionId", txn.getId()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/transactions")
    public ResponseEntity<?> getTransactions(@RequestHeader("Authorization") String auth) {
        String username = extractUsername(auth);
        List<Transaction> transactions = accountService.getTransactions(username);
        return ResponseEntity.ok(transactions);
    }
}
