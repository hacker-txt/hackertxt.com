---
title: Introduction
category: Getting Started
description: Learn about the hacker.txt specification and how it helps define security testing boundaries
---

# Introduction to hacker.txt

The `hacker.txt` file is a proposed format for communicating security testing boundaries to ethical hackers and automated tools. It helps organizations clearly define what types of security testing are allowed and provides guidelines for responsible disclosure.

## Why hacker.txt?

Security testing is essential for maintaining robust systems, but it needs to be conducted within appropriate boundaries. The `hacker.txt` specification addresses this need by providing:

- Clear guidelines for security researchers
- Defined scope for testing
- Contact information for reporting
- Legal boundaries and protections

## Basic Example

```txt
Allow-Pentesting: yes
Testing-Scope: example.com, *.example.com
Testing-Window: 00:00-06:00 UTC
Security-Contact: security@example.com
```

## Format Rules

- Plain text file (UTF-8 encoded)
- Each directive follows the format: `Directive: Value` and stays on one line
- Use each directive once per section
- Comments start with `#`

## Getting Started

1. Generate your hacker.txt file using our generator
2. Place it at your domain root: `https://example.com/hacker.txt`
3. Optionally, add it to `/.well-known/hacker.txt`
4. Ensure it's publicly accessible

## Available Directives

For a complete list of all available directives and their usage, see our [Core Directives](/docs/directives) documentation.