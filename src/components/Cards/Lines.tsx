"use client";
// install (please try to align the version of installed @nivo packages)
// yarn add @nivo/line
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
// install (please try to align the version of installed @nivo packages)
// yarn add @nivo/line
import { ResponsiveLine } from "@nivo/line";

// make sure parent container have a defined height when using
// responsive component, otherwise height will be 0 and
// no chart will be rendered.
// website examples showcase many properties,
// you'll often use just a few of them.
const MyResponsiveLine = ({ data /* see data tab */ }: any) => {
  return (
    <ResponsiveLine
      data={data}
      margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
      xScale={{ type: "point" }}
      yScale={{
        type: "linear",
        min: "auto",
        max: "auto",
        stacked: true,
        reverse: false,
      }}
      yFormat=" >-.2f"
      curve="basis"
      axisTop={null}
      axisRight={null}
      axisBottom={null}
      axisLeft={null}
      enableGridX={false}
      colors={{ scheme: "category10" }}
      lineWidth={14}
      enablePoints={false}
      pointSize={3}
      pointColor={{ theme: "background" }}
      pointBorderColor="black"
      pointLabel="data.yFormatted"
      pointLabelYOffset={-20}
      areaOpacity={0}
      enableTouchCrosshair={true}
      useMesh={true}
      legends={[]}
    />
  );
};
export default function Lines() {
  const data = [
    {
      id: "japan",
      color: "hsl(22, 70%, 50%)",
      data: [
        {
          x: "plane",
          y: 131,
        },
        {
          x: "helicopter",
          y: 107,
        },
        {
          x: "boat",
          y: 143,
        },
        {
          x: "train",
          y: 194,
        },
        {
          x: "subway",
          y: 198,
        },
        {
          x: "bus",
          y: 249,
        },
        {
          x: "car",
          y: 78,
        },
        {
          x: "moto",
          y: 110,
        },
        {
          x: "bicycle",
          y: 83,
        },
        {
          x: "horse",
          y: 15,
        },
        {
          x: "skateboard",
          y: 277,
        },
        {
          x: "others",
          y: 176,
        },
      ],
    },
    {
      id: "france",
      color: "hsl(313, 70%, 50%)",
      data: [
        {
          x: "plane",
          y: 203,
        },
        {
          x: "helicopter",
          y: 68,
        },
        {
          x: "boat",
          y: 10,
        },
        {
          x: "train",
          y: 230,
        },
        {
          x: "subway",
          y: 23,
        },
        {
          x: "bus",
          y: 8,
        },
        {
          x: "car",
          y: 193,
        },
        {
          x: "moto",
          y: 224,
        },
        {
          x: "bicycle",
          y: 253,
        },
        {
          x: "horse",
          y: 80,
        },
        {
          x: "skateboard",
          y: 183,
        },
        {
          x: "others",
          y: 78,
        },
      ],
    },
    {
      id: "us",
      color: "hsl(310, 70%, 50%)",
      data: [
        {
          x: "plane",
          y: 117,
        },
        {
          x: "helicopter",
          y: 166,
        },
        {
          x: "boat",
          y: 287,
        },
        {
          x: "train",
          y: 14,
        },
        {
          x: "subway",
          y: 274,
        },
        {
          x: "bus",
          y: 142,
        },
        {
          x: "car",
          y: 140,
        },
        {
          x: "moto",
          y: 43,
        },
        {
          x: "bicycle",
          y: 138,
        },
        {
          x: "horse",
          y: 38,
        },
        {
          x: "skateboard",
          y: 165,
        },
        {
          x: "others",
          y: 183,
        },
      ],
    },
    {
      id: "germany",
      color: "hsl(152, 70%, 50%)",
      data: [
        {
          x: "plane",
          y: 180,
        },
        {
          x: "helicopter",
          y: 223,
        },
        {
          x: "boat",
          y: 79,
        },
        {
          x: "train",
          y: 54,
        },
        {
          x: "subway",
          y: 153,
        },
        {
          x: "bus",
          y: 91,
        },
        {
          x: "car",
          y: 124,
        },
        {
          x: "moto",
          y: 87,
        },
        {
          x: "bicycle",
          y: 178,
        },
        {
          x: "horse",
          y: 126,
        },
        {
          x: "skateboard",
          y: 248,
        },
        {
          x: "others",
          y: 176,
        },
      ],
    },
    {
      id: "norway",
      color: "hsl(257, 70%, 50%)",
      data: [
        {
          x: "plane",
          y: 268,
        },
        {
          x: "helicopter",
          y: 192,
        },
        {
          x: "boat",
          y: 119,
        },
        {
          x: "train",
          y: 21,
        },
        {
          x: "subway",
          y: 56,
        },
        {
          x: "bus",
          y: 84,
        },
        {
          x: "car",
          y: 64,
        },
        {
          x: "moto",
          y: 97,
        },
        {
          x: "bicycle",
          y: 18,
        },
        {
          x: "horse",
          y: 208,
        },
        {
          x: "skateboard",
          y: 299,
        },
        {
          x: "others",
          y: 35,
        },
      ],
    },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Calendar</CardTitle>
        <CardDescription>this All numbres of this years</CardDescription>
      </CardHeader>
      <CardContent className="h-[350px] items-center w-[420px]">
        <MyResponsiveLine data={data} />
      </CardContent>
    </Card>
  );
}
