---
title: Vulnerability Reporting
category: Guidelines
description: Guidelines for reporting security vulnerabilities discovered during testing
---

# Vulnerability Reporting

The hacker.txt specification includes several directives related to vulnerability reporting and responsible disclosure.

## Security Contact

Use the `Security-Contact` directive to specify where vulnerabilities should be reported:

```txt
Security-Contact: security@example.com
```

## Bug Bounty Programs

If you run a bug bounty program, specify it with the `Bug-Bounty` directive:

```txt
Bug-Bounty: https://bugbounty.example.com
```

## Responsible Disclosure

Define your disclosure timeline expectations:

```txt
Responsible-Disclosure: 90 days
```

This indicates researchers should wait 90 days after reporting before public disclosure.