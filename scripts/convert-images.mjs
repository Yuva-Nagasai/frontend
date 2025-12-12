import sharp from 'sharp';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const files = [
  'attached_assets/stock_images/ai_artificial_intell_3b92a392.jpg',
  'attached_assets/stock_images/ai_artificial_intell_56bff027.jpg',
  'attached_assets/stock_images/ai_artificial_intell_c141f912.jpg',
  'attached_assets/stock_images/digital_products_mar_eb1275a3.jpg',
  'attached_assets/stock_images/digital_products_mar_217af1a0.jpg',
  'attached_assets/stock_images/digital_products_mar_aa50a366.jpg',
  'attached_assets/stock_images/professional_e-learn_9e7fdc74.jpg',
  'attached_assets/stock_images/professional_e-learn_64dcaf64.jpg',
  'attached_assets/stock_images/professional_e-learn_6fb000a8.jpg',
  'attached_assets/stock_images/ai_productivity_tool_9d3d7b5e.jpg',
  'public/case1.jpg',
  'public/case2.jpg',
  'public/case3.jpg',
  'public/case4.jpg',
  'public/case5.jpg',
  'public/case6.jpg',
  'public/case7.jpg',
];

const run = async () => {
  for (const file of files) {
    const absolute = resolve(__dirname, '..', file);
    const base = absolute.replace(/\.jpg$/i, '');
    await sharp(absolute).webp({ quality: 72 }).toFile(`${base}.webp`);
    await sharp(absolute).avif({ quality: 60 }).toFile(`${base}.avif`);
    console.log('converted', file);
  }
};

run().catch((error) => {
  console.error('Image conversion failed:', error);
  process.exit(1);
});

