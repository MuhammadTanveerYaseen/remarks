FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install npm dependencies
RUN npm install

# Copy application files
COPY . .

# Expose port (default is 5000 from your code)
EXPOSE 5000

# Start the Node.js application
CMD ["npm", "start"]
