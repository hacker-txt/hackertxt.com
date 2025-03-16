---
title: Testing Types
category: Specification
description: Comprehensive list of all supported testing types organized by category
---

# Testing Types

The hacker.txt specification supports a wide range of security testing types organized into logical categories. Each testing type can be explicitly allowed or disallowed.

## Syntax

Testing types are specified using the `Testing-Types` directive:

```txt
Testing-Types: SQLi, XSS, CSRF, -DDoS, -Bruteforce
```

- No prefix: Testing type is explicitly allowed
- `-` prefix: Testing type is explicitly forbidden
- Omitted types: Status is undefined (implementation-dependent)

## Categories

### Injection Testing

Tests that attempt to inject malicious input into applications:

- `SQLi`: SQL Injection
- `NoSQLi`: NoSQL Injection
- `XSS`: Cross-Site Scripting
- `XXE`: XML External Entity
- `SSTI`: Server-Side Template Injection
- `Command Injection`: Operating System Command Injection
- `LDAP Injection`: Lightweight Directory Access Protocol Injection
- `Format String`: Format String Vulnerabilities

### Authentication & Authorization

Tests focusing on access control and identity:

- `Auth Bypass`: Authentication Bypass Attempts
- `2FA Bypass`: Two-Factor Authentication Bypass
- `JWT Testing`: JSON Web Token Testing
- `OAuth Testing`: OAuth Implementation Testing
- `SAML Testing`: SAML Implementation Testing
- `Session Testing`: Session Management Testing
- `IDOR`: Insecure Direct Object References

### Request Manipulation

Tests involving HTTP request manipulation:

- `CSRF`: Cross-Site Request Forgery
- `SSRF`: Server-Side Request Forgery
- `HTTP Request Smuggling`: HTTP Request Smuggling Attacks
- `HTTP Response Splitting`: HTTP Response Splitting Attacks
- `HTTP Parameter Pollution`: HTTP Parameter Pollution Testing

### Infrastructure

Tests targeting infrastructure and system-level vulnerabilities:

- `RCE`: Remote Code Execution
- `Path Traversal`: Directory Traversal
- `File Inclusion`: Local/Remote File Inclusion
- `Information Disclosure`: Sensitive Information Exposure
- `Open Redirect`: Open Redirect Vulnerabilities
- `Race Condition`: Race Condition Testing

### Explicitly Forbidden

Tests that are typically considered harmful:

- `DDoS`: Denial of Service Attacks
- `Bruteforce`: Brute Force Attacks
- `Social Engineering`: Social Engineering Attempts
- `Physical Security`: Physical Security Testing
- `Phishing`: Phishing Attempts
- `Data Exfiltration`: Unauthorized Data Exfiltration

## Best Practices

1. **Be Explicit**: Clearly specify which tests are allowed and disallowed
2. **Categorize Risks**: Group related testing types together
3. **Consider Impact**: Evaluate the potential impact of each test type
4. **Regular Review**: Periodically review and update allowed testing types

## Example Configuration

```txt
Testing-Types: SQLi, XSS, CSRF, IDOR, JWT Testing,
               Auth Bypass, Path Traversal,
               -DDoS, -Bruteforce, -Social Engineering,
               -Physical Security
```

This configuration:
- Allows common web security tests
- Explicitly forbids high-impact or out-of-scope tests
- Leaves other tests undefined