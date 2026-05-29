FROM node:22.15.1

# Something changed w/ Netskope.
# This will likely need to be added to other dockerfiles.
ENV NODE_EXTRA_CA_CERTS=/usr/local/share/ca-certificates/netskope.crt
COPY netskope.crt /usr/local/share/ca-certificates/
RUN update-ca-certificates

RUN corepack enable && corepack prepare yarn@4.11.0 --activate

# yarn install in a way that allows caching
COPY package.json /app/package.json
COPY yarn.lock /app/yarn.lock
COPY .yarnrc.yml /app/.yarnrc.yml

RUN cd /app && yarn install --immutable

# copy the rest of the content
WORKDIR /app
EXPOSE 80

COPY src /app/src
COPY tsconfig.json ./
COPY tsconfig.dist.json /app/tsconfig.dist.json
COPY modules.d.ts /app/modules.d.ts

RUN yarn build

CMD ["yarn", "start"]
