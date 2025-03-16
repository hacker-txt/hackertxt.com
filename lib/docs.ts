import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const docsDirectory = path.join(process.cwd(), 'content/docs');

// Define the order of categories
const categoryOrder = [
  'Getting Started',
  'Specification',
  'Guidelines',
  'Advanced Features'
];

export async function getDocumentationLinks() {
  const files = fs.readdirSync(docsDirectory);
  
  const links = files
    .filter(file => file.endsWith('.md'))
    .map(file => {
      const fullPath = path.join(docsDirectory, file);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);
      
      return {
        title: data.title,
        slug: file.replace(/\.md$/, ''),
        category: data.category || 'General',
      };
    })
    .sort((a, b) => {
      // First sort by category order
      const categoryA = categoryOrder.indexOf(a.category);
      const categoryB = categoryOrder.indexOf(b.category);
      
      if (categoryA !== categoryB) {
        // If one category is not in the order list, put it at the end
        if (categoryA === -1) return 1;
        if (categoryB === -1) return -1;
        return categoryA - categoryB;
      }
      
      // Then sort by title within each category
      return a.title.localeCompare(b.title);
    });

  return links;
}

export async function getDocumentationPage(slug: string) {
  const fullPath = path.join(docsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    meta: data,
    content,
  };
}