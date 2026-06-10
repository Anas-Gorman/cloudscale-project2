# Use official Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy app file
COPY app.js .

# Expose port 80
EXPOSE 80

# Run the app
CMD ["node", "app.js"]