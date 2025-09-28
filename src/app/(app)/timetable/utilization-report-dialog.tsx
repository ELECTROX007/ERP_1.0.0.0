
"use client";

import { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { useApp } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';

type UtilizationReportDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

const chartConfig = {
  bookings: {
    label: 'Bookings',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export function UtilizationReportDialog({ isOpen, onOpenChange }: UtilizationReportDialogProps) {
  const { resources, resourceBookings } = useApp();

  const chartData = useMemo(() => {
    return resources.map(resource => {
      const count = resourceBookings.filter(booking => booking.resourceId === resource.id).length;
      return {
        name: resource.name,
        bookings: count,
      };
    });
  }, [resources, resourceBookings]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Resource Utilization Report</DialogTitle>
          <DialogDescription>
            A summary of how many times each resource has been booked.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Card>
            <CardHeader>
              <CardTitle>Total Bookings per Resource</CardTitle>
              <CardDescription>This chart shows the all-time booking count for each resource.</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <BarChart accessibilityLayer data={chartData} margin={{ top: 20 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value.slice(0, 10)}
                  />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="bookings" fill="var(--color-bookings)" radius={4} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)} variant="secondary">
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
