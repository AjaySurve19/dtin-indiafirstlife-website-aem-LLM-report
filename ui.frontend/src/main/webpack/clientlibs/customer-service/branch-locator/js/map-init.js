// document.querySelector(".branchlocator-map").addEventListener("load",initMap);
$(document).ready(function () {
  $(".btnFunc").click(function () {
    var readmoreVal = $(this).attr("data-btnvalue");
    if (readmoreVal == "btnVal2") {
      var dots = document.getElementById("dots1");
      var moreText = document.getElementById("more1");
      var btnText = document.getElementById("myBtn1");
      if (dots.style.display === "none") {
        dots.style.display = "inline";
        btnText.innerHTML = "Read more";
        moreText.style.display = "none";
      } else {
        dots.style.display = "none";
        btnText.innerHTML = "Read less";
        moreText.style.display = "inline";
      }
    }
  });
  initMap();
});
// var responsiveZoom = (window.innerWidth < 768) ? 5.95 : 5.60;
var infowindow = new google.maps.InfoWindow();
var map = new google.maps.Map(document.getElementById('map-canvas'), {
  zoom: 4,
  center: new google.maps.LatLng(21.145800, 79.088158),
  mapTypeId: google.maps.MapTypeId.ROADMAP
});
var locations = [
  ['State:Tamil Nadu City: Chennai', 13.082680, 80.270721, 1],
  ['State:Rajasthan City:Jaipur ', 26.912434, 75.787270, 2],
  ['State:Maharashtra City: Pune', 18.520430, 73.856743, 3],
  ['State:Rajasthan City:Kota ', 44.066841, -103.250275, 4],
  ['State:Maharashtra City: Nagpur', 21.145800, 79.088158, 5],
  ['State:Delhi City:New Delhi', 28.6517, 77.2219, 6],
  ['State:Rajasthan City:Jodhpur', 26.2757, 73.0297, 7],
  ['State:Rajasthan City:Bikaner', 28.6517, 77.2219, 8],
  ['State:Tamil Nadu City:Tiruppur', 11.1018, 77.3452, 9]
];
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

function initMap() {

  var marker, i;


  for (i = 0; i < locations.length; i++) {
    marker = new google.maps.Marker({
      position: new google.maps.LatLng(locations[i][1], locations[i][2]),
      map: map
    });

    google.maps.event.addListener(marker, 'click', (function (marker, i) {
      return function () {
        infowindow.setContent(locations[i][0]);
        infowindow.open(map, marker);
      }
    })(marker, i));
  }
}

function markerclick(cityname,latitude,longitude) {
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




// Add event listeners to buttons
document.querySelectorAll('.branchlocator-card .card .btn').forEach(function (button) {
  button.addEventListener('click', function () {
    var latitude = parseFloat(this.getAttribute('data-lat'));
    var longitude = parseFloat(this.getAttribute('data-long'));
    var cityName = this.innerText;
    markerclick(cityName, latitude, longitude);
  });
})