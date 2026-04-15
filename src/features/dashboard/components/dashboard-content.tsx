"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface DashboardContentProps {
  data: Array<{
    date: string;
    revenue: number;
    cost: number;
    profit: number;
  }>;
}

const DashboardContent = ({ data }: DashboardContentProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly sales for 1 month</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis />
              <Legend verticalAlign="bottom" height={36} />
              <Tooltip />

              <Bar
                dataKey="revenue"
                fill="#3b82f6"
                name={"รายรับ (Revenue)"}
                barSize={50}
              />

              <Bar
                dataKey="cost"
                fill="#E53E3E"
                name={"ต้นทุน (cost)"}
                barSize={50}
              />

              <Bar
                dataKey="profit"
                fill="#22c55e"
                name={"กําไร (profit)"}
                barSize={50}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardContent;
