"use client";
import { Transition } from "@mantine/core";

import {
  Accordion,
  Card,
  Image,
  Text,
  Badge,
  Button,
  Group,
} from "@mantine/core";
import { IconFile, IconFile3d } from "@tabler/icons-react";
import S2 from "./SidekickContent/S2";
import S3 from "./SidekickContent/S3";
import S2A from "./SidekickContent/S2A";
import { DonutChart } from "@mantine/charts";
import { data } from "@/app/data";

export default function Sidekick() {
  return (
    <div
      id="About"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "50px",
      }}
    >
      <div>
        <h1>Simplify the analysis of your creative project files</h1>

        <p style={{ textAlign: "center" }}>
          Save time and money by automating file analysis: 3d files and images.{" "}
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 2fr 2fr",
              columnGap: "25px",
              marginTop: "45px",
              color: "#000",
              width: "75%",
            }}
          >
            <Card padding="lg" radius="md" withBorder>
              <Card.Section style={{ padding: "10px" }}>
                <Image src="Side1.png" height={160} alt="Norway" radius="md" />

                <DonutChart data={data} startAngle={180} endAngle={0} />
              </Card.Section>

              <Group justify="space-between" mt="md" mb="xs">
                <Text fw={500}>92% technical analysis savings</Text>
              </Group>

              <Text size="sm" c="dimmed">
                Upload files to our cloud and analyze them in seconds, saving
                hours of diagnostic work.
              </Text>
            </Card>

            <Card padding="lg" radius="md" withBorder>
              <Card.Section style={{ padding: "10px" }}>
                <Image
                  src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-8.png"
                  height={160}
                  alt="Norway"
                  radius="md"
                />
              </Card.Section>

              <Group justify="space-between" mt="md" mb="xs">
                <Text fw={500}>40% higher productivity</Text>
              </Group>

              <Text size="sm" c="dimmed">
                Focus on creating, your creativity is at the heart of our
                software. Leave the technical part to us.
              </Text>
            </Card>

            <Card padding="lg" radius="md" withBorder>
              <Card.Section style={{ padding: "10px" }}>
                <Image
                  src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-8.png"
                  height={160}
                  alt="Norway"
                  radius="md"
                />
              </Card.Section>

              <Group justify="space-between" mt="md" mb="xs">
                <Text fw={500}>Avoid overtime</Text>
              </Group>

              <Text size="sm" c="dimmed">
                Save unexpected problems and unplanned overtime. Adjust your
                budget and optimize your time.
              </Text>
            </Card>
          </div>
        </div>
      </div>

      <S2 />
      <S2A />
      <S3 />
    </div>
  );
}
