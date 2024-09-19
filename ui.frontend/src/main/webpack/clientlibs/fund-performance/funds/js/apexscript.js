var chart = null;
export function chartgenerate(fund, fundname) {

  if (chart != null) {
    chart.destroy();
  }
  // Example data with date and value pairs for two series
  /*var series1 = [
    { x: '2024-06-01', y: 28 },
    { x: '2024-06-08', y: 28.6 },
    { x: '2023-06-12', y: 28.45 },
    { x: '2023-06-15', y: 29.45 },
    { x: '2023-06-19', y: 29.2 },
    { x: '2023-06-28', y: 29.75 },
    { x: '2023-07-01', y: 28 },
    { x: '2023-07-08', y: 28.6 },
    { x: '2023-07-12', y: 28.45 },
    { x: '2023-07-15', y: 29.45 },
    { x: '2023-07-19', y: 29.2 },
    { x: '2023-07-28', y: 29.75 },
    // Add more data points as needed
  ];*/

  fund.forEach(function (obj) {
    obj.x = obj.EffectiveDate;
    delete obj.EffectiveDate;
    obj.y = obj.UnitPrice;
    delete obj.UnitPrice;
  });
  var series2 = fund;
  series2.sort((a, b) => new Date(a.x) - new Date(b.x));
  var effectiveDates = series2.map(function (obj) {
    return obj.x;
  });
  var dateObjects = effectiveDates.map(function (dateString) {
    return new Date(dateString);
  });

  // Find the minimum and maximum dates
  var minDate = new Date(Math.min.apply(null, dateObjects));
  var maxDate = new Date(Math.max.apply(null, dateObjects));

  // Format minDate and maxDate as "yyyy-mm-dd" strings
  var formattedMinDate = formatDateToYYYYMMDD(minDate);
  var formattedMaxDate = formatDateToYYYYMMDD(maxDate);
  var formattedSeries2 = series2.map(function (series2Item) {
    return {
      x: new Date(series2Item.x).getTime(),  // Convert x to timestamp
      y: parseFloat(series2Item.y)           // Convert y to numeric value
    };
  });
 

  // Calculate tickAmount based on number of data points
  function calculateTickAmount(data) {
    var dataPoints = data.length;
    if (dataPoints <= 4) {
      return dataPoints; // Show one tick for each data point
    } else if (dataPoints <= 10) {
      return dataPoints - 1; // Show one less tick than data points
    } else {
      return 5; // Default number of ticks if data points are more than 10
    }
  }

  // Determine tickAmount dynamically
  var tickAmount = calculateTickAmount(series2);
  var options = {
    series: [
      {
        name: fundname,
        type: 'area',
        color: '#f4a537',
        data: formattedSeries2
      }
    ],
    chart: {
      // events: {
      //   mounted: (chart) => {
      //     chart.windowResizeHandler();
      //   }
      // },
    //   sparkline: {
    //     enabled: true
    // },
      height: 368,
      width:'100%',
      type: 'line',
      stacked: false,
      toolbar: {
        show: false
      },
      zoom: {
        enabled: true,
        type: 'x',
        min: 100
      }
    },
    stroke: {
      width: [2],
      curve: 'smooth'
    },
    fill: {
      type: ['solid', 'gradient'],
      gradient: {
        shade: 'dark',
        type: 'vertical',
        shadeIntensity: 0.9,
        gradientToColors: ['#F2652259', '#F2652200'], // Corrected to array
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
      axisTicks: {
        show: true,
      },
      tickPlacement: 'on',
      labels: {
        show: true,
        offsetY: 2,
        format: 'dd MMM yyyy',
        datetimeUTC: false,
        showDuplicates: false,
        trim: false
      },
      title: {
        text: 'Date'
      },
      min: new Date(minDate).getTime(),
      max: new Date(maxDate).getTime(),
      tickAmount: tickAmount
    },
    yaxis: {
      title: {
        text: 'NAV (in Rs.)'
      },
    },
    grid: {
      show: true,
      borderColor: '#90A4AE',
      strokeDashArray: 0,
      position: 'back',
      padding: {
        right: 50,
      },
      xaxis: {
        lines: {
          show: true
        }
      },
      yaxis: {
        lines: {
          show: true
        }
      }
    },
    legend: {
      position: 'bottom',
      offsetY: 10,
      floating: false,
      itemMargin: {
        vertical: 10
      },
      zIndex: 1000,
      onItemHover: {
        highlightDataSeries: true
      }
    }
  };
  console.log('options', options);
  console.log('series2', series2);
  console.log('formattedMinDate', formattedMinDate);
  console.log('formattedMaxDate ', formattedMaxDate);


  chart = new ApexCharts(document.querySelector("#chart"), options);
  document.querySelector(".chart-table .frm-date").innerHTML = formattedMinDate.replaceAll("-", "/");
  document.querySelector(".chart-table .to-date").innerHTML = formattedMaxDate.replaceAll("-", "/");

  chart.render();
  // chart.resetSeries();
  renderNavTable(series2);
  
  window.dispatchEvent(new Event('resize'));
}



function renderNavTable(series2) {
  document.querySelector(".ifl-fund-performance .individualcard .chart-table .table").innerHTML = '';
  var tableinnerhtml = "";
  tableinnerhtml += '<table>';
  tableinnerhtml += '<tr>';
  tableinnerhtml += ' <th>Date</th>';
  tableinnerhtml += ' <th>NAV (in Rs.)</th>';
  tableinnerhtml += ' </tr>';
  for (var i = 0; i < series2.length; i++) {
    tableinnerhtml += ' <tr>';
    tableinnerhtml += ' <td>' + series2[i].x.replace("00:00:00.0", "") + '</td>';
    tableinnerhtml += ' <td>' + series2[i].y + '</td>';
    tableinnerhtml += ' </tr>';
  }
  tableinnerhtml += '</table>'
  document.querySelector(".ifl-fund-performance .individualcard .chart-table .table").innerHTML = tableinnerhtml;
}

function formatDateToYYYYMMDD(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-based
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}