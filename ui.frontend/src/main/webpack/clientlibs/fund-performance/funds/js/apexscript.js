 // Example data with date and value pairs for two series
 var series1 = [
  { x: '2023-06-01', y: 28},
  { x: '2023-06-08', y: 28.6},
  { x: '2023-06-12', y: 28.45},
  { x: '2023-06-15', y: 29.45},
  { x: '2023-06-19', y: 29.2},
  { x: '2023-06-28', y: 29.75},
  { x: '2023-07-01', y: 28},
  { x: '2023-07-08', y: 28.6},
  { x: '2023-07-12', y: 28.45},
  { x: '2023-07-15', y: 29.45},
  { x: '2023-07-19', y: 29.2},
  { x: '2023-07-28', y: 29.75},
  // Add more data points as needed
];

var series2 = [
  { x: '2023-06-01', y: 28.5 },
  { x: '2023-06-05', y: 28.75 },
  { x: '2023-06-08', y: 28.65 },
  { x: '2023-06-15', y: 29.55 },
  { x: '2023-06-18', y: 29.4 },
  { x: '2023-06-26', y: 30 },
  // Add more data points as needed
];



var options = {
  series: [
    {
      name: 'Benchmark',
      type: 'line',
      color: '#19417A',
      data: series1,
      
    },
    {
      name: 'Equity Fund',
      type: 'area',
      color: '#f4a537',
      data: series2
    }
  ],
  chart: {
      height: 368,
      type: 'line',
      stacked: false,
      toolbar: {
    show: false
  }
    },
    stroke: {
      width: [2, 2, ],
      curve: 'smooth'
    },

    fill: {
        type: ['solid','gradient'],
        gradient: {
          shade: 'dark',
          type: 'vertical',
          shadeIntensity: 0.9,
          gradientToColors: ['#F2652259, #F2652200'],
          opacityFrom: 0.9,
          opacityTo: 0.1,
          stops: [0, 100],
          colorStops: [
            { offset: 0, color: '#F2652259' },
            { offset: 100, color: '#F2652200' }
          ]
        }
      },


  xaxis: {
    type: 'datetime',
    categories: series1.map(point => point.x),
    tickAmount: 12,
    labels: {
      datetimeFormatter: {
        month: 'MMM\'yyyy'
      }
    },
    min: new Date('2023-06-01').getTime(),
    max: new Date('2023-12-31').getTime()
  },
  grid: {
position: 'front'
},

grid: {
show: true,
borderColor: '#90A4AE',
strokeDashArray: 0,
position: 'back',
xaxis: {
    lines: {
        show: true
    }
},  
yaxis: {
    lines: {
        show: true
    }
},  
},



legend: {
position: 'bottom',
offsetY: 10,
floating: false,
itemMargin: {
  vertical: 10
},
zIndex: 1000   ,
onItemHover: {
      highlightDataSeries: true
  },
},

};


var chart = new ApexCharts(document.querySelector("#chart"), options);
chart.render();