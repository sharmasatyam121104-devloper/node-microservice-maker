export const rootTsConfigTamplates = ()=>{
    return `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "./dist",
    "rootDir": "./src",

    "strict": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,

    "types": ["node"]
  },
  "include": ["src"]
}
`
}


export const rootGitIngnoreTamplates = ()=>{
    return `
    
# Dependencies
node_modules/

# Build output
dist/
build/

# Environment files
.env
.env.*
!.env.example

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# Runtime files
pids/
*.pid
*.seed
*.pid.lock

# Coverage
coverage/
.nyc_output/

# TypeScript
*.tsbuildinfo

# IDEs
.vscode/
.idea/

# OS files
.DS_Store
Thumbs.db

# Temporary files
tmp/
temp/
.cache/

# Misc
*.tgz

    `
}


export const rootPackageDotJsonTamplates = (projectName: string)=>{
  return `{
  "name": "${projectName}",
  "version": "0.0.1",
  "description": "",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "install-all": "tsx src/install-all.ts",
    "uninstall-all": "tsx src/uninstall-all.ts",
    "run-all": "tsx src/run-all.ts",
    "stop-all": "tsx src/stop-all.ts"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "devDependencies": {
    "@types/node": "^26.4.0",
    "tsx": "^4.23.5",
    "typescript": "^7.0.2"
  },
}
`
}


const rootReadmeTemplate = (projectName: string) => {
  return `# ${projectName}

## Description

This project was generated using Node Microservice Maker.

## Installation

\`\`\`bash
npm install
\`\`\`

## Development

\`\`\`bash
npm run dev
\`\`\`

## Build

\`\`\`bash
npm run build
\`\`\`

## Start

\`\`\`bash
npm start
\`\`\`
`;
};

