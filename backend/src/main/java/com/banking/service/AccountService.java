package com.banking.service;

import com.banking.model.Transaction;
import com.banking.model.User;
import com.banking.repository.TransactionRepository;
import com.banking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class AccountService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Transactional
    public Transaction transfer(String fromUsername, String toAccount, BigDecimal amount) {
        User sender = getUserByUsername(fromUsername);
        User receiver = userRepository.findByAccountNumber(toAccount)
                .orElseThrow(() -> new RuntimeException("Recipient account not found"));

        if (sender.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        sender.setBalance(sender.getBalance().subtract(amount));
        receiver.setBalance(receiver.getBalance().add(amount));
        userRepository.save(sender);
        userRepository.save(receiver);

        Transaction txn = new Transaction();
        txn.setUser(sender);
        txn.setType("TRANSFER");
        txn.setAmount(amount);
        txn.setToAccount(toAccount);
        txn.setDescription("Transfer to " + toAccount);
        return transactionRepository.save(txn);
    }

    @Transactional
    public Transaction mobileRecharge(String username, String phoneNumber, BigDecimal amount) {
        User user = getUserByUsername(username);

        if (user.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        user.setBalance(user.getBalance().subtract(amount));
        userRepository.save(user);

        Transaction txn = new Transaction();
        txn.setUser(user);
        txn.setType("RECHARGE");
        txn.setAmount(amount);
        txn.setDescription("Mobile recharge for " + phoneNumber);
        return transactionRepository.save(txn);
    }

    public List<Transaction> getTransactions(String username) {
        User user = getUserByUsername(username);
        return transactionRepository.findByUserOrderByCreatedAtDesc(user);
    }
}
