# TypeScript Kafka Playground

This project demonstrates a simple Kafka producer and consumer using TypeScript. It includes Docker Compose for running Kafka locally and Makefile commands for common tasks.

## Project Structure

- `producer.ts` — Kafka producer implementation in TypeScript
- `consumer.ts` — Kafka consumer implementation in TypeScript
- `docker-compose.yml` — Docker Compose file to run Kafka and Zookeeper
- `Makefile` — Common commands for development
- `package.json` — Project dependencies and scripts

## Getting Started

### Prerequisites
- Node.js & npm
- Docker & Docker Compose

### Install Dependencies
```sh
npm install
```

### Start Kafka (Docker)
```sh
make start-kafka
```

### Run Producer
```sh
make start-producer
```

### Run Consumer
```sh
make start-consumer
```

## Formatting Code
Format TypeScript files using Prettier:
```sh
npx prettier --write *.ts
```

## Git
A `.gitignore` is included for Node.js and TypeScript projects.

## License
MIT
