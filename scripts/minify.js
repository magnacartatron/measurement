const fs = require('fs');
const path = require('path');
const { minify } = require('terser');

async function minifyFiles(dir) {
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
            await minifyFiles(filePath);
        } else if (file.endsWith('.js')) {
            const code = fs.readFileSync(filePath, 'utf8');
            const result = await minify(code, {
                compress: {
                    dead_code: true,
                    drop_console: false,
                    drop_debugger: true,
                    keep_fargs: false,
                    passes: 2
                },
                mangle: {
                    keep_classnames: true,
                    keep_fnames: false
                },
                format: {
                    comments: false
                }
            });
            
            if (result.code) {
                fs.writeFileSync(filePath, result.code);
                console.log(`Minified: ${filePath}`);
            }
        }
    }
}

minifyFiles('./build').catch(console.error);