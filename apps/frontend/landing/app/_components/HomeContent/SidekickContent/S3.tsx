import {
  Accordion,
  Card,
  Image,
  Text,
  Badge,
  Button,
  Group,
} from "@mantine/core";

export default function S3() {
  return (
    <Card
      id="S3"
      shadow="sm"
      padding="xl"
      radius="md"
      style={{
        paddingBottom: "0px",
        background: "url(/IntSoft.png)",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        minHeight: "250px",
        paddingTop: "175px",
        minWidth: "75%",
      }}
    >
      <Group justify="center" mt="xl">
        <Badge color="gray">SOON</Badge>
      </Group>

      <div style={{ width: "100%" }}>
        <div
          style={{ display: "flex", justifyContent: "center", gap: "150px" }}
        ></div>

        <Group justify="center" mt="lg" mb="lg">
          <Text fw={500} size="xl">
            Connect your work in the cloud
          </Text>
        </Group>
        <Group justify="center" mt="lg" mb="lg">
          <Text size="sm" c="dimmed">
            Tired of working in different sessions? Connect your work via
            Beemeral
          </Text>
        </Group>
      </div>
    </Card>
  );
}
