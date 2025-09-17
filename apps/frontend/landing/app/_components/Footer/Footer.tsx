import { SimpleGrid, Text, Divider, Space, Group } from "@mantine/core";

export default function Footer() {
  return (
    <div style={{ paddingLeft: "25px", paddingRight: "25px" }}>
      <Space h="xl" />
      <Space h="xl" />

      <SimpleGrid cols={3}>
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              height: "100%",
            }}
          >
            <Text size="xs">
              Copyright 2024 Beemeral S.L. All rights reserved.
            </Text>
          </div>
        </div>
        <div>
          <Group justify="center">
            <img
              src="logo3D.png"
              style={{ width: "25%", marginBottom: "0px" }}
            ></img>
          </Group>
        </div>
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              height: "100%",
            }}
          >
            <Text size="xs">Privacy Policy / Cookies / Legal</Text>
          </div>
        </div>
      </SimpleGrid>
    </div>
  );
}
