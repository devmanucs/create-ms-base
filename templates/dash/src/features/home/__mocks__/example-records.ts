import { fakerPT_BR as faker } from "@faker-js/faker";

import type { ExampleRecord } from "@/features/home/types/example-record";

faker.seed(42);

export const EXAMPLE_RECORDS: ExampleRecord[] = Array.from({ length: 32 }, () => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
  email: faker.internet.email(),
  createdAt: faker.date.past({ refDate: "2026-01-01" }),
}));
