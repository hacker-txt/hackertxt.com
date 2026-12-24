import { parseHackerTxt, PolicyImportError } from '@/lib/parser'

describe('parseHackerTxt', () => {
  it('should parse basic hacker.txt configuration', () => {
    const content = `
# Example hacker.txt
Allow-Pentesting: yes
Testing-Scope: example.com
Testing-Window: 09:00-17:00 UTC
Testing-Types: SQLi, XSS, -DDoS
Security-Contact: security@example.com
Bug-Bounty: https://example.com/bounty
Responsible-Disclosure: 90
Legal-Notice: Please follow responsible disclosure practices
`

    const result = parseHackerTxt(content)

    expect(result.allowPentesting).toBe('yes')
    expect(result.testingScope).toBe('example.com')
    expect(result.testingWindow).toBe('09:00-17:00 UTC')
    expect(result.testingTypesConfig).toEqual({
      SQLi: 'allowed',
      XSS: 'allowed',
      DDoS: 'disallowed'
    })
    expect(result.securityContact).toBe('security@example.com')
    expect(result.bugBounty).toBe('https://example.com/bounty')
    expect(result.responsibleDisclosure).toBe(90)
    expect(result.legalNotice).toBe('Please follow responsible disclosure practices')
  })

  it('should parse configuration with no pentesting allowed', () => {
    const content = `
Allow-Pentesting: no
Legal-Notice: Security testing is not permitted on this domain
`

    const result = parseHackerTxt(content)

    expect(result.allowPentesting).toBe('no')
    expect(result.legalNotice).toBe('Security testing is not permitted on this domain')
    expect(result.testingScope).toBeUndefined()
    expect(result.testingWindow).toBeUndefined()
  })

  it('should parse domain-specific rules', () => {
    const content = `
Allow-Pentesting: yes
Testing-Scope: *.example.com
Testing-Types: SQLi, XSS

Rules: api.example.com
Allow-Pentesting: no

Rules: staging.example.com
Testing-Window: 00:00-06:00 UTC
Testing-Types: SQLi, -XSS, CSRF
`

    const result = parseHackerTxt(content)

    expect(result.allowPentesting).toBe('yes')
    expect(result.testingScope).toBe('*.example.com')
    expect(result.domainRules).toHaveLength(2)

    const apiRule = result.domainRules![0]
    expect(apiRule.domains).toBe('api.example.com')
    expect(apiRule.allowPentesting).toBe('no')

    const stagingRule = result.domainRules![1]
    expect(stagingRule.domains).toBe('staging.example.com')
    expect(stagingRule.testingWindow).toBe('00:00-06:00 UTC')
    expect(stagingRule.testingTypesConfig).toEqual({
      SQLi: 'allowed',
      XSS: 'disallowed',
      CSRF: 'allowed'
    })
  })

  it('should handle empty testing types correctly', () => {
    const content = `
Allow-Pentesting: yes
Testing-Scope: example.com
`

    const result = parseHackerTxt(content)

    expect(result.allowPentesting).toBe('yes')
    expect(result.testingScope).toBe('example.com')
    expect(result.testingTypesConfig).toEqual({})
  })

  it('should ignore comments and empty lines', () => {
    const content = `
# This is a comment
Allow-Pentesting: yes

# Another comment
Testing-Scope: example.com

# Testing types comment
Testing-Types: SQLi, XSS
`

    const result = parseHackerTxt(content)

    expect(result.allowPentesting).toBe('yes')
    expect(result.testingScope).toBe('example.com')
    expect(result.testingTypesConfig).toEqual({
      SQLi: 'allowed',
      XSS: 'allowed'
    })
  })

  it('should handle malformed input gracefully', () => {
    const content = `
Allow-Pentesting: invalid-value
Security-Contact: not-an-email
Bug-Bounty: not-a-url
Responsible-Disclosure: not-a-number
`

    expect(() => parseHackerTxt(content)).toThrow()
  })

  it('should parse complex testing types with spaces', () => {
    const content = `
Allow-Pentesting: yes
Testing-Types: SQLi, XSS, CSRF, -DDoS, -Brute Force, Social Engineering
`

    const result = parseHackerTxt(content)

    expect(result.testingTypesConfig).toEqual({
      SQLi: 'allowed',
      XSS: 'allowed',
      CSRF: 'allowed',
      DDoS: 'disallowed',
      'Brute Force': 'disallowed',
      'Social Engineering': 'allowed'
    })
  })

  it('should handle colon in values correctly', () => {
    const content = `
Allow-Pentesting: yes
Testing-Window: 09:00-17:00 UTC
Bug-Bounty: https://example.com:8080/bounty
`

    const result = parseHackerTxt(content)

    expect(result.testingWindow).toBe('09:00-17:00 UTC')
    expect(result.bugBounty).toBe('https://example.com:8080/bounty')
  })

  it('should leave settings a rule omits to inherit from the global section', () => {
    const [rule] = parseHackerTxt(`
Allow-Pentesting: yes
Testing-Window: 00:00-06:00 UTC
Rules: api.example.com
`).domainRules!

    expect(rule.testingWindow).toBeUndefined()
    expect(rule.allowPentesting).toBeUndefined()
  })

  it('should read testing types wrapped after a comma', () => {
    const result = parseHackerTxt(`
Allow-Pentesting: yes
Testing-Types: SQLi, XSS,
               -DDoS, - Phishing,
Testing-Window: anytime
`)

    expect(result.testingTypesConfig).toEqual({
      SQLi: 'allowed',
      XSS: 'allowed',
      DDoS: 'disallowed',
      Phishing: 'disallowed'
    })
    expect(result.testingWindow).toBe('anytime')
  })

  it('should allow the same directive in separate rules', () => {
    const result = parseHackerTxt(`
Allow-Pentesting: yes
Rules: a.example.com
Allow-Pentesting: no
Rules: b.example.com
Allow-Pentesting: no
`)

    expect(result.domainRules).toHaveLength(2)
  })

  it.each([
    ['Allow-Pentesting: No', /Allow-Pentesting/],
    ['Allow-Pentesting: no\nSecurity-Contact: nope', /Security-Contact/],
    ['Allow-Pentesting: no\nResponsible-Disclosure: 0', /Responsible-Disclosure/],
    ['Allow-Pentesting: no\nRules: a.example.com\nAllow-Pentesting: maybe', /Allow-Pentesting/],
    ['Security-Contact: a@example.com', /Allow-Pentesting/]
  ])('should name the directive to correct in %j', (content, directive) => {
    expect(() => parseHackerTxt(content)).toThrow(PolicyImportError)
    expect(() => parseHackerTxt(content)).toThrow(directive)
  })

  it.each([
    'testing-types: -DDoS',
    'no testing on weekends',
    'Testing-Types: SQLi,\nno testing on weekends',
    'Testing-Types: SQLi,\n# note\n  XSS',
    'Testing-Types: -DDoS\nTesting-Types: SQLi',
    'Allow-Pentesting: no',
    'Testing-Types: -SQLi, SQLi',
    'Rules: a.example.com\nTesting-Window: anytime\nTesting-Window: 00:00-06:00 UTC',
    'Rules: api.example.com\nTesting-Scope: api.example.com'
  ])('should reject %j instead of silently dropping it', (lines) => {
    expect(() => parseHackerTxt('Allow-Pentesting: yes\n' + lines)).toThrow(PolicyImportError)
  })
})
