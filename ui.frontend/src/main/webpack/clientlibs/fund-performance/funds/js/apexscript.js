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
  var options = {
    series: [
      /* {
         name: 'Benchmark',
         type: 'line',
         color: '#19417A',
         data: series1,
 
       },*/
      {
        name: fundname,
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
      width: [2, 2,],
      curve: 'smooth'
    },
    fill: {
      type: ['solid', 'gradient'],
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
      axisTicks: {
        "show": true,
        "offsetX": 6
      },
      tickPlacement:'between',
     
      /* categories: series1.map(point => point.x),*/
       tickAmount: '6',
      labels: {
        // datetimeFormatter: {
        //   month: 'MMM\'yyyy'
        // }
        format: 'dd MMM yyyy',
        datetimeUTC: false,
        showDuplicates: false,
      }, title: {
        text: "Date"
      },
      min: new Date(formattedMinDate).getTime(),
      max: new Date(formattedMaxDate).getTime()
    },
    yaxis: {
      title: {
        text: 'NAV (in Rs.)'
      }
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
          show: true,
         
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
      zIndex: 1000,
      onItemHover: {
        highlightDataSeries: true
      },
    },

  };
  console.log(options);


  chart = new ApexCharts(document.querySelector("#chart"), options);
  document.querySelector(".chart-table .frm-date").innerHTML = formattedMinDate.replaceAll("-", "/");
  document.querySelector(".chart-table .to-date").innerHTML = formattedMaxDate.replaceAll("-", "/");
  chart.render();
  chart.resetSeries();
  renderNavTable(series2);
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