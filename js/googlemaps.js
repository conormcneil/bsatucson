function initMap() {

  var center = {
    lat: 32.2717185,
    lng: -111.0011934
  }

  var map = new google.maps.Map(document.getElementById('map'), {
    center: center,
    zoom: 14
  });

  var marker = new google.maps.Marker({
    position: center,
    map: map,
    title: 'Bouley, Schippers & Associates'
  });

  var infowindow = new google.maps.InfoWindow({
    content: '<div id="map-info"><h3>Bouley, Schippers & Associates</h3><p>1661 W Prince Rd\n#101\nTucson, AZ 85716</p><p>520-623-7573</p><a href="https://goo.gl/maps/Dsz9hJc1Bu92" target="_blank">Directions</a></div>',
    position: {
      lat: 32.2717185,
      lng: -111.0011934
    }
  });

  // InfoWindow.open(map, marker); // TODO original
  map.open(map);
}
