FROM node:14.15-alpine
WORKDIR /usr/src/app
COPY package.json ./
RUN npm install --only=prod
COPY src ./src
EXPOSE 3002
CMD [ "npm", "start" ]
