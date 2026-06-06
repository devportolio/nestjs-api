FROM node:16-alpine

WORKDIR /usr/src/app

COPY . .

RUN yarn install --frozen-lockfile && yarn cache clean

RUN yarn build

EXPOSE 4000

CMD [ "node", "dist/main.js" ]