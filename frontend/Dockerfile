FROM node:20-slim

WORKDIR /app

# Copia os arquivos de pacotes
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia o resto do código
COPY . .

# Expõe a porta do Next.js
EXPOSE 3000

# Roda o modo desenvolvimento
CMD ["npm", "run", "dev"]