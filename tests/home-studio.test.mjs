import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
test('homepage has style studio instead of gallery or recent items',()=>{const s=read('src/app/store.tsx');assert.match(s,/<StyleBuilder products=/);assert.doesNotMatch(s,/<StyleGallery/);assert.match(s,/\['product','shop'\]\.includes\(route\)/);assert.match(s,/categoriesRef\.current;if\(!el\|\|document.hidden/);assert.match(s,/4000\);return\(\)=>window.clearInterval/)});
test('studio uses catalog, size chart, and explicit color before checkout',()=>{const s=read('src/app/components/style-builder.tsx');assert.match(s,/chartFor\(product\)/);assert.match(s,/products.filter/);assert.match(s,/selected.length!==groups.length\|\|selected.some\(c=>!c.color\)/);assert.match(s,/add\(selected\)/)});
