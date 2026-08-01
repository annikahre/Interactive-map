var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'opacity': 0.516000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_INFOCountryPopulationandErasmusstudents_1 = new ol.format.GeoJSON();
var features_INFOCountryPopulationandErasmusstudents_1 = format_INFOCountryPopulationandErasmusstudents_1.readFeatures(json_INFOCountryPopulationandErasmusstudents_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INFOCountryPopulationandErasmusstudents_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INFOCountryPopulationandErasmusstudents_1.addFeatures(features_INFOCountryPopulationandErasmusstudents_1);
var lyr_INFOCountryPopulationandErasmusstudents_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INFOCountryPopulationandErasmusstudents_1, 
                style: style_INFOCountryPopulationandErasmusstudents_1,
                popuplayertitle: 'INFO: Country, Population and Erasmus students',
                interactive: true,
    title: 'INFO: Country, Population and Erasmus students<br />\
    <img src="styles/legend/INFOCountryPopulationandErasmusstudents_1_0.png" /> 2012 - 28901<br />\
    <img src="styles/legend/INFOCountryPopulationandErasmusstudents_1_1.png" /> 28901 - 78107<br />\
    <img src="styles/legend/INFOCountryPopulationandErasmusstudents_1_2.png" /> 78107 - 126427<br />\
    <img src="styles/legend/INFOCountryPopulationandErasmusstudents_1_3.png" /> 126427 - 294414<br />\
    <img src="styles/legend/INFOCountryPopulationandErasmusstudents_1_4.png" /> 294414 - 751737<br />' });

lyr_ESRIGraylight_0.setVisible(true);lyr_INFOCountryPopulationandErasmusstudents_1.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_INFOCountryPopulationandErasmusstudents_1];
lyr_INFOCountryPopulationandErasmusstudents_1.set('fieldAliases', {'Country': 'Country', 'Population estim. ': 'Population estim. ', 'Leaving': 'Leaving', 'Arriving': 'Arriving', 'Erasmus students (total)': 'Erasmus students (total)', });
lyr_INFOCountryPopulationandErasmusstudents_1.set('fieldImages', {'Country': 'TextEdit', 'Population estim. ': 'TextEdit', 'Leaving': 'TextEdit', 'Arriving': 'TextEdit', 'Erasmus students (total)': 'Range', });
lyr_INFOCountryPopulationandErasmusstudents_1.set('fieldLabels', {'Country': 'inline label - visible with data', 'Population estim. ': 'inline label - visible with data', 'Leaving': 'inline label - visible with data', 'Arriving': 'inline label - visible with data', 'Erasmus students (total)': 'inline label - visible with data', });
lyr_INFOCountryPopulationandErasmusstudents_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});