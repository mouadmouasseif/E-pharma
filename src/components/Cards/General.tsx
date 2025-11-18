"use client";
// install (please try to align the version of installed @nivo packages)
// yarn add @nivo/line
import { ResponsiveLine } from "@nivo/line";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

// make sure parent container have a defined height when using
// responsive component, otherwise height will be 0 and
// no chart will be rendered.
// website examples showcase many properties,
// you'll often use just a few of them.
const MyResponsiveLine = (props: any) => {
  return (
    <ResponsiveLine
      data={props.data}
      margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
      xScale={{ type: "point" }}
      yScale={{
        type: "linear",
        min: "auto",
        max: "auto",
        stacked: true,
        reverse: false,
      }}
      yFormat=" >-.2f"
      axisTop={null}
      axisRight={null}
      axisBottom={{
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legend: "transportation",
        legendOffset: 36,
        legendPosition: "middle",
        truncateTickAt: 0,
      }}
      axisLeft={{
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legend: "count",
        legendOffset: -40,
        legendPosition: "middle",
        truncateTickAt: 0,
      }}
      pointSize={10}
      pointColor={{ theme: "background" }}
      pointBorderWidth={2}
      pointBorderColor={{ from: "serieColor" }}
      pointLabel="data.yFormatted"
      pointLabelYOffset={-12}
      enableTouchCrosshair={true}
      useMesh={true}
      legends={[
        {
          anchor: "bottom-right",
          direction: "column",
          justify: false,
          translateX: 100,
          translateY: 0,
          itemsSpacing: 0,
          itemDirection: "left-to-right",
          itemWidth: 80,
          itemHeight: 20,
          itemOpacity: 0.75,
          symbolSize: 12,
          symbolShape: "circle",
          symbolBorderColor: "rgba(0, 0, 0, .5)",
          effects: [
            {
              on: "hover",
              style: {
                itemBackground: "rgba(0, 0, 0, .03)",
                itemOpacity: 1,
              },
            },
          ],
        },
      ]}
    />
  );
};
export default function General() {
  const data = [
    {
      id: "japan",
      color: "hsl(289, 70%, 50%)",
      data: [
        {
          x: "plane",
          y: 16,
        },
        {
          x: "helicopter",
          y: 45,
        },
        {
          x: "boat",
          y: 0,
        },
        {
          x: "train",
          y: 61,
        },
        {
          x: "subway",
          y: 19,
        },
        {
          x: "bus",
          y: 297,
        },
        {
          x: "car",
          y: 293,
        },
        {
          x: "moto",
          y: 153,
        },
        {
          x: "bicycle",
          y: 63,
        },
        {
          x: "horse",
          y: 45,
        },
        {
          x: "skateboard",
          y: 21,
        },
        {
          x: "others",
          y: 203,
        },
      ],
    },
    {
      id: "france",
      color: "hsl(174, 70%, 50%)",
      data: [
        {
          x: "plane",
          y: 12,
        },
        {
          x: "helicopter",
          y: 182,
        },
        {
          x: "boat",
          y: 2,
        },
        {
          x: "train",
          y: 108,
        },
        {
          x: "subway",
          y: 161,
        },
        {
          x: "bus",
          y: 141,
        },
        {
          x: "car",
          y: 278,
        },
        {
          x: "moto",
          y: 239,
        },
        {
          x: "bicycle",
          y: 246,
        },
        {
          x: "horse",
          y: 194,
        },
        {
          x: "skateboard",
          y: 241,
        },
        {
          x: "others",
          y: 268,
        },
      ],
    },
    {
      id: "us",
      color: "hsl(74, 70%, 50%)",
      data: [
        {
          x: "plane",
          y: 66,
        },
        {
          x: "helicopter",
          y: 184,
        },
        {
          x: "boat",
          y: 116,
        },
        {
          x: "train",
          y: 147,
        },
        {
          x: "subway",
          y: 124,
        },
        {
          x: "bus",
          y: 118,
        },
        {
          x: "car",
          y: 212,
        },
        {
          x: "moto",
          y: 174,
        },
        {
          x: "bicycle",
          y: 71,
        },
        {
          x: "horse",
          y: 298,
        },
        {
          x: "skateboard",
          y: 21,
        },
        {
          x: "others",
          y: 200,
        },
      ],
    },
    {
      id: "germany",
      color: "hsl(200, 70%, 50%)",
      data: [
        {
          x: "plane",
          y: 99,
        },
        {
          x: "helicopter",
          y: 35,
        },
        {
          x: "boat",
          y: 107,
        },
        {
          x: "train",
          y: 183,
        },
        {
          x: "subway",
          y: 209,
        },
        {
          x: "bus",
          y: 117,
        },
        {
          x: "car",
          y: 156,
        },
        {
          x: "moto",
          y: 40,
        },
        {
          x: "bicycle",
          y: 6,
        },
        {
          x: "horse",
          y: 21,
        },
        {
          x: "skateboard",
          y: 108,
        },
        {
          x: "others",
          y: 22,
        },
      ],
    },
    {
      id: "norway",
      color: "hsl(65, 70%, 50%)",
      data: [
        {
          x: "plane",
          y: 56,
        },
        {
          x: "helicopter",
          y: 160,
        },
        {
          x: "boat",
          y: 251,
        },
        {
          x: "train",
          y: 253,
        },
        {
          x: "subway",
          y: 162,
        },
        {
          x: "bus",
          y: 148,
        },
        {
          x: "car",
          y: 21,
        },
        {
          x: "moto",
          y: 189,
        },
        {
          x: "bicycle",
          y: 79,
        },
        {
          x: "horse",
          y: 136,
        },
        {
          x: "skateboard",
          y: 255,
        },
        {
          x: "others",
          y: 206,
        },
      ],
    },
  ];
  return (
    <Card className="w-full h-[500px]">
      <CardHeader>
        <CardTitle>This Week</CardTitle>
        <CardDescription>this All Results of this Week</CardDescription>
      </CardHeader>
      <CardContent className=" grid grap-2 w-[700px] h-[300px]">
        <MyResponsiveLine data={data} />
      </CardContent>
    </Card>
  );
}
