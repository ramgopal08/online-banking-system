package com.banking.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
@Data
@NoArgsConstructor
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String type; // TRANSFER, RECHARGE, DEPOSIT, WITHDRAWAL

    @Column(precision = 15, scale = 2, nullable = false)
    private BigDecimal amount;

    private String description;

    private String toAccount;

    private String status = "SUCCESS";

    private LocalDateTime createdAt = LocalDateTime.now();
}
