"use client";
import Eyes from "@/app/_components/SVG/Eyes";
import { SimpleGrid, Divider } from "@mantine/core";

import { Card, Image, Text, Badge, Button, Group } from "@mantine/core";
import Entry1 from "@/app/News/NewsContent/Entry1";
import Entry2 from "@/app/News/NewsContent/Entry2";
import Entry3 from "@/app/News/NewsContent/Entry3";

export default function News() {
  return (
    <div id="News">
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ width: "75%" }}>
          <h1>News</h1>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ width: "75%" }}>
          <SimpleGrid cols={3} spacing="lg">
            <div>
              <Entry3 />
            </div>
            <div>
              <Entry2 />
            </div>
            <div>
              <Entry1 />
            </div>
          </SimpleGrid>
        </div>
      </div>
    </div>
  );
}
