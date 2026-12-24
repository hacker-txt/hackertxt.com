---
title: Multiple Domain Rules
category: Advanced Features
description: Learn how to specify different security testing rules for different domains and subdomains
---

# Multiple Domain Rules

While a single set of rules is sufficient for most cases, hacker.txt supports defining different rules for specific domains or groups of domains.

## Basic Structure

Multiple rule sets are defined using the `Rules` directive followed by domain-specific configurations:

```txt
# Global settings
Allow-Pentesting: yes
Security-Contact: security@example.com

# Domain-specific rules
Rules: api.example.com
Testing-Types: SQLi, IDOR, -RCE
Testing-Window: 00:00-04:00 UTC

Rules: example.com, www.example.com
Testing-Types: XSS, CSRF, SQLi
Testing-Window: anytime

Rules: static.example.com
Allow-Pentesting: no
```

## Inheritance

- Domain-specific rules inherit global settings unless explicitly overridden
- Global settings are defined at the top of the file
- Reporting fields are global. Place `Security-Contact`, `Bug-Bounty`, `Responsible-Disclosure` and `Legal-Notice` before the first `Rules` section. The importer rejects reporting fields inside domain rules, and lines it does not recognize.

## Priority

1. Most specific domain match takes precedence
2. Earlier rules take precedence over later rules for equal specificity
3. Global settings are used as fallback

## Example with Inheritance

```txt
# Global settings
Allow-Pentesting: yes
Security-Contact: security@example.com
Testing-Types: XSS, CSRF
Responsible-Disclosure: 90

# API-specific rules
Rules: api.example.com
Testing-Types: SQLi, IDOR
Testing-Window: 00:00-04:00 UTC

# Static content rules
Rules: static.example.com
Allow-Pentesting: no
```

In this example:
- api.example.com allows SQLi and IDOR testing only during specific hours
- static.example.com disallows all testing
- All other domains inherit the global XSS and CSRF testing permissions