import { Card, Image, Text, Badge, Button, Group } from "@mantine/core";

export default function Entry1() {
  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      styles={{
        root: {
          height: "100%",
          justifyContent: "space-between",
        },
      }}
    >
      <Card.Section>
        <Image src="Entry1.png" height={160} alt="Norway" />
      </Card.Section>

      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={500}>
          Optimizing creative teams: 2023 has been amazing, but 2024...
        </Text>
      </Group>

      <Text size="sm" c="dimmed">
        We bid farewell to 2023 in Beemeral with a smile from ear to ear. It has
        been a year of learning and beautiful memories that we keep for the
        whole team. But... What does 2024 have in store for us?{" "}
      </Text>

      <Button color="gray" fullWidth mt="md" radius="md">
        Read more
      </Button>
    </Card>
  );
}
