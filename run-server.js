const { exec } = require('child_process');

child = exec('npm run server:start', { cwd: __dirname });

child.stdout.pipe(process.stdout);
child.stderr.pipe(process.stderr);