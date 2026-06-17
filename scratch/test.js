import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function test() {
  console.log("Loading jsdom...");
  const { JSDOM } = await import('jsdom');
  console.log("Loading html-to-jsx...");
  const HTMLtoJSX = (await import('html-to-jsx')).default;
  console.log("Modules loaded!");
  
  const converter = new HTMLtoJSX({ createClass: false });
  const jsx = converter.convert('<div class="hello" style="opacity:0">World <img src="a.png"></div>');
  console.log(jsx);
}
test().catch(console.error);
