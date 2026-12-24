---
title: Core Directives
category: Specification
description: Detailed explanation of all core directives in the hacker.txt specification
---

# Core Directives

The hacker.txt specification defines several core directives that control different aspects of security testing. Each directive follows the format: `Directive: Value`

## Allow-Pentesting

Controls whether security testing is permitted.

```txt
Allow-Pentesting: yes
```

- Values: `yes` | `no`
- Default: `no`
- Required: Yes

## Testing-Scope

Defines which domains and subdomains are in scope for testing.

```txt
Testing-Scope: example.com, *.example.com
```

- Use comma-separated list for multiple domains
- Use `*` for wildcard subdomains
- Use `none` to explicitly forbid all testing
- Required: No, but recommended

## Testing-Types

Specifies allowed and forbidden testing types.

```txt
Testing-Types: SQLi, XSS, CSRF, -DDoS, -Bruteforce
```

- Prefix with `-` to forbid specific types
- See [Testing Types](/docs/testing-types) for complete list
- Required: No, but recommended

## Testing-Window

Specifies when testing is allowed.

```txt
Testing-Window: 00:00-06:00 UTC
```

- Use 24-hour format in UTC
- Use `anytime` for unrestricted testing
- Required: No
- Default: `anytime`

## Security-Contact

Specifies where to report security issues.

```txt
Security-Contact: security@example.com
```

- Email address for security reports
- Required: No, but strongly recommended

## Bug-Bounty

Links to bug bounty program information.

```txt
Bug-Bounty: https://bugbounty.example.com
```

- URL to bug bounty program details. The generator requires HTTPS for export, including for imported files.
- Required: No

## Responsible-Disclosure

Defines the timeline for responsible disclosure.

```txt
Responsible-Disclosure: 90
```

- Number of days before public disclosure
- Required: No
- Default: omitted. Use a positive whole number of days from receipt of the report.

## Legal-Notice

Provides legal context for security testing.

```txt
Legal-Notice: Unauthorized testing outside these boundaries is prohibited.
```

- Legal disclaimer or warning
- Required: No

## Rules

Defines domain-specific rules (see [Multiple Domain Rules](/docs/multi-domain)).

```txt
Rules: api.example.com
Testing-Types: SQLi, IDOR
Testing-Window: 00:00-04:00 UTC
```

- Starts a new section for domain-specific rules
- Can override `Allow-Pentesting`, `Testing-Window` and `Testing-Types`. Omitted directives inherit the global value
- Required: No

## Example Configuration

```txt
# Global settings
Allow-Pentesting: yes
Testing-Scope: example.com, *.example.com
Testing-Window: anytime
Testing-Types: SQLi, XSS, CSRF, -DDoS, -Bruteforce
Security-Contact: security@example.com
Bug-Bounty: https://bugbounty.example.com
Responsible-Disclosure: 90

Legal-Notice: Unauthorized testing is prohibited.

# Domain-specific rules
Rules: api.example.com
Testing-Types: SQLi, IDOR
Testing-Window: 00:00-04:00 UTC
```