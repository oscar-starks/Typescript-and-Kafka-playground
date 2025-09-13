start-kafka:
	docker-compose up

start-consumer:
	npx ts-node consumer.ts

start-producer:
	npx ts-node producer.ts

run-prettier:
	npx prettier --write *.ts