# 1. Start with a standard Node.js environment
FROM node:18-bullseye

# 2. Install the Java JDK (This is the secret sauce for your custom compiler!)
RUN apt-get update && \
    apt-get install -y default-jdk && \
    apt-get clean

# 3. Create a folder inside the container for your app
WORKDIR /app

# 4. Copy your package files and install your dependencies
COPY package*.json ./
RUN npm install

# 5. Copy the rest of your backend code into the container
COPY . .

# 6. Expose the port your server runs on
EXPOSE 5000

# 7. Command to start your server
CMD ["node", "server.js"]