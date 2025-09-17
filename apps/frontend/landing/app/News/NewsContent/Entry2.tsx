import { Card, Image, Text, Badge, Button, Group } from "@mantine/core";

export default function Entry2() {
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
        <Image src="Entry2.png" height={160} alt="Norway" />
      </Card.Section>

      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={500}>
          Beemeral rebranding: creating a universe to house creativity
        </Text>
      </Group>
      <Text size="sm" c="dimmed">
        {
          "At the epicenter of our rebranding is our new logo, a stylized 'b' figure superimposed on a circular element. What will this circular element be? This design is not only visually appealing, but also carries with it a deep meaning that reflects our identity and values. And above all, our purpose."
        }
      </Text>

      <Button color="gray" fullWidth mt="md" radius="md">
        Read more
      </Button>
    </Card>
  );
}
