FROM node:22-alpine

# Update and install required dependencies
RUN apk update && apk upgrade && \
    apk add --no-cache curl git openssh-client bash && \
    npm install -g npm@10.8.3 && \
    npm i -g @nestjs/cli


WORKDIR /home/node/app

COPY /entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

RUN chown -R node:node /home/node


USER node

CMD ["/entrypoint.sh"]


EXPOSE 3031
