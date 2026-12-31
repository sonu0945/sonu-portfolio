import react from '@vitejs/plugin-react';import { existsSync } from 'node:fs';
export default {define:{__HAS_RESUME__:existsSync(new URL('./public/Sonu_Kushwaha_Resume.pdf',import.meta.url))},base:'./',plugins:[react()]};
