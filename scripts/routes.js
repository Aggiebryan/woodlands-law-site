import fs from 'node:fs';

const staticRoutes = JSON.parse(fs.readFileSync(new URL('../content/routes.json',import.meta.url)));

export async function getAllRoutes() {
 const posts=JSON.parse(fs.readFileSync(new URL('../content/posts.json',import.meta.url)));
 const events=JSON.parse(fs.readFileSync(new URL('../content/events.json',import.meta.url)));
 const categories=JSON.parse(fs.readFileSync(new URL('../content/categories.json',import.meta.url)));
 return [...new Set([...staticRoutes,'/blog',...posts.flatMap(p=>['/wp/'+p.slug,'/blog/'+p.slug]),...events.map(e=>'/events/'+e.slug),...Object.keys(categories).flatMap(id=>['/wp/category/'+id,'/blog/category/'+id])])];
}
