import { createVercelBlogApp, createVercelNodeHandler } from '../src/index.js';

export const app = createVercelBlogApp();

export default createVercelNodeHandler(app);
