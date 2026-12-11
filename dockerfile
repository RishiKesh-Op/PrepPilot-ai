FROM node:26-alpine

COPY ./Backend .

RUN npm install

CMD [ "node", "server.js" ]