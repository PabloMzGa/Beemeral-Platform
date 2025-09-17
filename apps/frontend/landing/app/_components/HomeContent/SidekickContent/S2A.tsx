import { Text, Group, Divider, Paper, FloatingPosition } from "@mantine/core";
import {
  IconBoxModel,
  IconGridDots,
  IconNumber2Small,
  IconPolygonOff,
  IconSquareArrowDown,
  IconTriangles,
} from "@tabler/icons-react";
import { ReactElement } from "react";
import { Tooltip } from "@mantine/core";

export default function S2A() {
  return (
    <div id="S2A">
      <Group justify="center" mt="lg" mb="lg">
        <Text fw={500} size="xl">
          Multiple files, one flow
        </Text>
      </Group>

      <Group justify="center" mt="xs" mb="lg">
        <Text size="sm" c="dimmed" mb="lg">
          Work with files in various formats within the same work window, store
          everything you need to develop your project.
        </Text>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 2fr 2fr",
            paddingBottom: "0px",
            width: "75%",
            alignItems: "center",
            justifyItems: "center",
          }}
        >
          <div>
            {" "}
            <SmallPaper
              icon={<IconPolygonOff />}
              text="Detect Ngons"
              tooltopPosition="left"
              tooltipLabel="Ngons are polygons with more than 4 vertices, 
              they can cause problems in the rendering or implementation of the model"
            />
            <SmallPaper
              icon={<IconTriangles />}
              text="Density of triangles"
              tooltopPosition="left"
              tooltipLabel="The density of triangles can affect the performance of the model.
              Is calculated by the number of triangles and the size of the model."
            />
            <SmallPaper
              icon={<IconGridDots />}
              text="Density of Vertices"
              tooltopPosition="left"
              tooltipLabel="The density of vertices can affect the performance of the model.
              Is calculated by the number of vertices and the size of the model. 
              Also, we take into account all vertices, not just the one from the mesh."
            />
          </div>
          <div>
            <img
              src="model.png"
              style={{
                width: "100%",
                paddingBottom: "0px",
                justifyItems: "end",
                marginBottom: "-17px",
              }}
            ></img>
          </div>
          <div>
            <SmallPaper
              icon={<IconBoxModel />}
              text="Unoptimized Faces"
              tooltopPosition="right"
              tooltipLabel="Unoptimized faces are those that could be removed without affecting the visually.
              They usually appears by inserting faces or dong too many cuts."
            />
            <SmallPaper
              icon={<IconNumber2Small />}
              text="Double Vertices"
              tooltopPosition="right"
              tooltipLabel="Double vertices are those that are repeated in the same position or really close to each other."
            />
            <SmallPaper
              icon={<IconSquareArrowDown />}
              text="Reversed Faces"
              tooltopPosition="right"
              tooltipLabel="Reversed faces are not facing the outside of the model, 
              they can cause problems in the rendering or implementation of the model, as well
              as being invisible in some contexts."
            />
          </div>
        </div>
      </Group>

      <Divider my="xs" labelPosition="center" mt="xs" mb="xs" size="xs" />
    </div>
  );
}

function SmallPaper({
  icon,
  text,
  tooltopPosition,
  tooltipLabel,
}: {
  icon: ReactElement;
  text: string;
  tooltopPosition?: FloatingPosition | undefined;
  tooltipLabel?: string;
}) {
  return (
    <Tooltip
      label={tooltipLabel}
      position={tooltopPosition}
      offset={10}
      multiline
      w={220}
      withArrow
    >
      <Paper shadow="xs" p="xs" style={{ marginBottom: "15px" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          {icon}
          <div style={{ minWidth: "300px" }}>
            <Text>{text}</Text>
          </div>
        </div>
      </Paper>
    </Tooltip>
  );
}
