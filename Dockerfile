FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install && \
    sed -i "s/h\['authorization'\] = \`Bearer \${this.token}\`;/h['apiKey'] = this.token;/" \
    /app/node_modules/@useflagly/sdk-javascript/dist/index.js

COPY . .

CMD ["node", "index.js"]
