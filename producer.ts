import { Kafka } from 'kafkajs';

async function runProducer() {
  const kafka = new Kafka({
    clientId: 'my-producer',
    brokers: ['localhost:9094'],
  });

  const producer = kafka.producer();
  await producer.connect();

  await producer.send({
    topic: 'test-topic',
    messages: [{ key: `key`, value: `hello world` }],
  });

  console.log(`✅ Sent message: hello world`);

  await producer.disconnect();
}

runProducer().catch(console.error);
