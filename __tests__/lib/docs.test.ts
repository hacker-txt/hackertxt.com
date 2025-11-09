import { getDocumentationLinks, getDocumentationPage } from '@/lib/docs'
import fs from 'fs'
import path from 'path'

// Mock fs module
jest.mock('fs')
jest.mock('path')

const mockFs = fs as jest.Mocked<typeof fs>
const mockPath = path as jest.Mocked<typeof path>

describe('docs utility functions', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    
    // Mock path.join to return a simple concatenation
    mockPath.join.mockImplementation((...args) => args.join('/'))
    
    // Mock process.cwd()
    jest.spyOn(process, 'cwd').mockReturnValue('/mock/project')
  })

  describe('getDocumentationLinks', () => {
    it('should return sorted documentation links', async () => {
      const mockFiles = ['introduction.md', 'specification.md', 'advanced.md']
      const mockFileContents = {
        'introduction.md': '---\ntitle: Getting Started\ncategory: Getting Started\n---\nContent',
        'specification.md': '---\ntitle: Specification Overview\ncategory: Specification\n---\nContent',
        'advanced.md': '---\ntitle: Advanced Features\ncategory: Advanced Features\n---\nContent'
      }

      mockFs.readdirSync.mockReturnValue(mockFiles as any)
      mockFs.readFileSync.mockImplementation((filePath) => {
        const fileName = filePath.toString().split('/').pop()
        return mockFileContents[fileName as keyof typeof mockFileContents] || ''
      })

      const links = await getDocumentationLinks()

      expect(links).toHaveLength(3)
      expect(links[0]).toEqual({
        title: 'Getting Started',
        slug: 'introduction',
        category: 'Getting Started'
      })
      expect(links[1]).toEqual({
        title: 'Specification Overview',
        slug: 'specification',
        category: 'Specification'
      })
      expect(links[2]).toEqual({
        title: 'Advanced Features',
        slug: 'advanced',
        category: 'Advanced Features'
      })
    })

    it('should filter non-markdown files', async () => {
      const mockFiles = ['introduction.md', 'README.txt', 'specification.md', 'image.png']
      const mockFileContents = {
        'introduction.md': '---\ntitle: Getting Started\ncategory: Getting Started\n---\nContent',
        'specification.md': '---\ntitle: Specification Overview\ncategory: Specification\n---\nContent'
      }

      mockFs.readdirSync.mockReturnValue(mockFiles as any)
      mockFs.readFileSync.mockImplementation((filePath) => {
        const fileName = filePath.toString().split('/').pop()
        return mockFileContents[fileName as keyof typeof mockFileContents] || ''
      })

      const links = await getDocumentationLinks()

      expect(links).toHaveLength(2)
      expect(links.every(link => link.slug.endsWith('.md') === false)).toBe(true)
    })

    it('should handle files without category metadata', async () => {
      const mockFiles = ['uncategorized.md']
      const mockFileContents = {
        'uncategorized.md': '---\ntitle: Uncategorized Doc\n---\nContent without category'
      }

      mockFs.readdirSync.mockReturnValue(mockFiles as any)
      mockFs.readFileSync.mockImplementation((filePath) => {
        const fileName = filePath.toString().split('/').pop()
        return mockFileContents[fileName as keyof typeof mockFileContents] || ''
      })

      const links = await getDocumentationLinks()

      expect(links).toHaveLength(1)
      expect(links[0].category).toBe('General')
    })
  })

  describe('getDocumentationPage', () => {
    it('should return page metadata and content', async () => {
      const mockContent = '---\ntitle: Test Page\ncategory: Test\n---\n# Test Content\n\nThis is test content.'

      mockFs.readFileSync.mockReturnValue(mockContent)

      const page = await getDocumentationPage('test-slug')

      expect(page.meta).toEqual({
        title: 'Test Page',
        category: 'Test'
      })
      expect(page.content).toBe('# Test Content\n\nThis is test content.')
      expect(mockFs.readFileSync).toHaveBeenCalled()
    })

    it('should handle page without frontmatter', async () => {
      const mockContent = '# Plain Markdown\n\nNo frontmatter here.'

      mockFs.readFileSync.mockReturnValue(mockContent)

      const page = await getDocumentationPage('plain')

      expect(page.meta).toEqual({})
      expect(page.content).toBe('# Plain Markdown\n\nNo frontmatter here.')
    })
  })
})