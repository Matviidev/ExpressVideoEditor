# Use an official Node.js runtime as a parent image
FROM node:18-alpine

# Set the working directory in the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install any needed packages
RUN npm install

# Copy the rest of the application code
COPY . .

# Create the data directories and initialize with empty JSON arrays
RUN mkdir -p data && \
  echo "[]" > data/sessions && \
  echo "[]" > data/users && \
  echo "[]" > data/videos

# Expose the port the app runs on
EXPOSE 8060

# Define the command to run the app
CMD [ "node", "src/index.js" ]
