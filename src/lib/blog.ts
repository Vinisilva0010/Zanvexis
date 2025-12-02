import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/posts');

// 1. AQUI ESTÁ A CORREÇÃO: Definimos a "Interface" (o formato dos dados)
export interface PostData {
  id: string;
  content: string;
  title: string;
  date: string;
  description: string;
  image: string;
  author: string;
}

export function getSortedPostsData() {
  // Cria a pasta se não existir para não dar erro
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    const id = fileName.replace(/\.mdx$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    // Avisamos ao TypeScript que matterResult.data tem esses campos
    return {
      id,
      ...(matterResult.data as { title: string; date: string; description: string; image: string; author: string }),
    };
  });

  // Ordena por data
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

// 2. Aplicamos a tipagem no retorno dessa função também
export function getPostData(id: string): PostData {
  const fullPath = path.join(postsDirectory, `${id}.mdx`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const matterResult = matter(fileContents);

  return {
    id,
    content: matterResult.content,
    ...(matterResult.data as { title: string; date: string; description: string; image: string; author: string }),
  };
}