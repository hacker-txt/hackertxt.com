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
Responsible-Disclosure: 90
```

This example requests 90 calendar days from receipt of a report until public disclosure. Both generators leave the period blank by default. Omit it unless you have an agreed policy. Older files with a suffix such as `90 days` are accepted on import.

## Reporting without testing permission

Both generators start with testing off and require a contact email to export. Use a monitored team inbox. Older files without a contact can still be imported. A reporting address does not grant permission to test.

## Publish security.txt separately

Use [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116.html) for reporting contact discovery. Publish `/.well-known/security.txt` over HTTPS with a `Contact` URI and an `Expires` timestamp less than a year ahead. Schedule a review before expiry. Keep both files consistent. The expiry date applies to the contact file, not to the disclosure period.