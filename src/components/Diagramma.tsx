import React from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import { chartsTooltipClasses } from '@mui/x-charts/ChartsTooltip';

const products = [
  { productName: 'Jan', price: 3000, hasDiscount: true, discountPrice: 10 },
  { productName: 'Feb', price: 8000, hasDiscount: true, discountPrice: 1000 },
  { productName: 'Mar', price: 14000, hasDiscount: false, discountPrice: 0 },
  { productName: 'Apr', price: 14000, hasDiscount: true, discountPrice: 80 },
  { productName: 'May', price: 18020, hasDiscount: true, discountPrice: 3300 },
  { productName: 'Jun', price: 6000, hasDiscount: false, discountPrice: 20000 },
  { productName: 'Jul', price: 5800, hasDiscount: false, discountPrice: 8000 },
  { productName: 'Aug', price: 13099, hasDiscount: false, discountPrice: 7000 },
  { productName: 'Sep', price: 14100, hasDiscount: false, discountPrice: 20000 },
  { productName: 'Oct', price: 16100, hasDiscount: false, discountPrice: 30000 },
  { productName: 'Nov', price: 13100, hasDiscount: false, discountPrice: 20000 },
  { productName: 'Dec', price: 23100, hasDiscount: false, discountPrice: 20000 },
];

const xAxisLabels = products.map(p => p.productName);
const originalPrices = products.map(p => p.price);
const discountedPrices = products.map(p =>
  p.hasDiscount ? p.price - p.discountPrice : p.price
);

const maxPriceIndex = originalPrices.indexOf(Math.max(...originalPrices));

export default function Diagramma() {
  return (
    <div className='bg-white dark:bg-[#1f2937] dark:text-white border border-gray-100 rounded-[10px] shadow p-[20px] w-full'>
      
      <LineChart
        height={300}
        xAxis={[
          {
            scaleType: 'band',
            data: xAxisLabels,
            tickLabelStyle: { fill: '#6C737F' },
          },
        ]}
        yAxis={[
          {
            tickLabelStyle: { fill: '#6C737F' },
          },
        ]}
        series={[
          {
            data: originalPrices,
            color: '#2563EB',
            label: 'Цена без скидки',
            showMark: true,
            highlightedPoint: {
              index: maxPriceIndex,
              color: '#F59E0B',
              size: 8,
            },
          },
          {
            data: discountedPrices,
            color: '#10B981',
            label: 'Цена со скидкой',
            showMark: true,
          },
        ]}
        sx={{
          '& .MuiChartsAxis-line': {
            display: 'none',
          },
          '& .MuiChartsAxis-tick': {
            display: 'none',
          },
          '& .MuiLineElement-root': {
            strokeWidth: 4,
          },
        }}
        slotProps={{
          tooltip: {
            sx: {
              [`&.${chartsTooltipClasses.root}`]: {
                backgroundColor: '#DBEAFE',
                borderRadius: 8,
                padding: '10px',
              },
              [`& .${chartsTooltipClasses.valueCell}`]: {
                color: '#2563EB',
                fontWeight: 'bold',
              },
              [`& .${chartsTooltipClasses.labelCell}`]: {
                color: '#1E293B',
              },
            },
          },
        }}
      />
    </div>
  );
}
