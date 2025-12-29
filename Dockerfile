# NodeJS Version 16
FROM node:16.18-buster-slim

# Copy Dir
COPY . ./src

# Work to Dir
WORKDIR /src

# Install PostgreSQL client
RUN apt-get update && apt-get install -y postgresql-client

# Copy package.json and package-lock.json
COPY package*.json ./

# install openssl
RUN apt-get update -y && apt-get install -y openssl

# Install Node Package
RUN npm install --legacy-peer-deps

# Copy the rest of the application code
COPY . .

# execute post start commands
# COPY entrypoint.sh .
# RUN chmod +x entrypoint.sh
# ENTRYPOINT ["/entrypoint.sh"]

EXPOSE 4000

# Cmd script
CMD ["npm", "run", "dev"]

