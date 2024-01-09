// var responsiveZoom = (window.innerWidth < 768) ? 5.95 : 5.60;
var infowindow = new google.maps.InfoWindow();
var map = new google.maps.Map(document.getElementById('map-canvas'), {
  zoom: 4,
  center: new google.maps.LatLng(21.145800, 79.088158),
  mapTypeId: google.maps.MapTypeId.ROADMAP
});
function locInfo(target) {
  var city = target.getAttribute("getCity");
  var marker;
  for (var i = 0; i < locations.length; i++) {
    if (locations[i][0].includes(city)) {
      marker = new google.maps.Marker({
        position: new google.maps.LatLng(locations[i][1], locations[i][2]),
        map: map
      });

      infowindow.setContent(locations[i][0]);
      infowindow.open(map, marker);
    }

  }

}

export function initMap(resp) {
  let branchLocatorList = resp.data.branchLocatorList.items;
  infowindow = new google.maps.InfoWindow();
  var map = new google.maps.Map(document.getElementById('map-canvas'), {
    zoom: 4,
    center: new google.maps.LatLng(21.145800, 79.088158),
    mapTypeId: google.maps.MapTypeId.ROADMAP
  });
  let locations = [];
  for (let j = 0; j < branchLocatorList.length; j++) {
    let location = [
      `State: ${branchLocatorList[j].hasOwnProperty('state') ? branchLocatorList[j].state : 'Unknown'} City: ${branchLocatorList[j].hasOwnProperty('city') ? branchLocatorList[j].city : 'Unknown'}`,
      parseFloat(branchLocatorList[j].hasOwnProperty('lat') ? branchLocatorList[j].lat : 0),
      parseFloat(branchLocatorList[j].hasOwnProperty('lng') ? branchLocatorList[j].lng : 0),
      j + 1
    ];

    locations.push(location);
  }
  var marker, i;


  for (i = 0; i < locations.length; i++) {
    marker = new google.maps.Marker({
      position: new google.maps.LatLng(locations[i][1], locations[i][2]),
      map: map
    });

    //   google.maps.event.addListener(marker, 'click', (function (marker, i) {
    //     return function () {
    //       infowindow.setContent(locations[i][0]);
    //       infowindow.open(map, marker);
    //     }
    //   })(marker, i));
  }
}

export function markerclick(cityname, latitude, longitude) {
  const myLatLng = { lat: latitude, lng: longitude };
  const map = new google.maps.Map(document.getElementById("map-canvas"), {
    zoom: 10,
    center: myLatLng,
  });

  new google.maps.Marker({
    position: myLatLng,
    map,
  });
}
