FROM node:22.15.1

# Something changed w/ Netskope.
# This will likely need to be added to other dockerfiles.
ENV NODE_EXTRA_CA_CERTS=/usr/local/share/ca-certificates/netskope.crt
COPY netskope.crt /usr/local/share/ca-certificates/
RUN update-ca-certificates

RUN corepack enable && corepack prepare yarn@4.11.0 --activate

# npm install in a way that allows caching
COPY package.json /app/package.json
COPY package-lock.json /app/package-lock.json
COPY .npmrc /app/.npmrc

RUN cd /app && npm install

# copy the rest of the content
WORKDIR /app
EXPOSE 80

COPY src /app/src
COPY tsconfig.json ./
COPY tsconfig.dist.json /app/tsconfig.dist.json
COPY modules.d.ts /app/modules.d.ts

RUN npm run build

CMD ["npm", "run", "start"]
