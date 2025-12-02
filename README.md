# Creating a Server with TypeScript
- npm init -y
- npm i express mongoose dotenv
- npm i -D typescript ts-node @types/node @types/express
- touch tsconfig.json
- (paste the following code into the tsconfig.json file:)
        {
      "compilerOptions": {
        "target": "es6",
        "module": "commonjs",
        "outDir": "./dist",
        "strict": true,
        "esModuleInterop": true,
        "skipLibCheck": true,
        "forceConsistentCasingInFileNames": true
      },
      "include": ["src/**/*.ts"],
      "exclude": ["node_modules"]
    }

- (Add the following scripts to the package.json:)
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "nodemon src/server.ts",
    "build": "tsc",
    "serve": "node dist/server.mjs"

- mkdir src
- touch src/server.ts