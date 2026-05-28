ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([682747.560329, 9187656.528720, 699581.639365, 9198357.077872]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_Positron_1 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 4.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_AksesibilitasJalanTiapUniv_2 = new ol.format.GeoJSON();
var features_AksesibilitasJalanTiapUniv_2 = format_AksesibilitasJalanTiapUniv_2.readFeatures(json_AksesibilitasJalanTiapUniv_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_AksesibilitasJalanTiapUniv_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AksesibilitasJalanTiapUniv_2.addFeatures(features_AksesibilitasJalanTiapUniv_2);
var lyr_AksesibilitasJalanTiapUniv_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AksesibilitasJalanTiapUniv_2, 
                style: style_AksesibilitasJalanTiapUniv_2,
                popuplayertitle: 'Aksesibilitas Jalan Tiap Univ',
                interactive: true,
    title: 'Aksesibilitas Jalan Tiap Univ<br />\
    <img src="styles/legend/AksesibilitasJalanTiapUniv_2_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/AksesibilitasJalanTiapUniv_2_1.png" /> 2,4km (30 menit)<br />' });
var format_PTNdiSurabaya_3 = new ol.format.GeoJSON();
var features_PTNdiSurabaya_3 = format_PTNdiSurabaya_3.readFeatures(json_PTNdiSurabaya_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_PTNdiSurabaya_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNdiSurabaya_3.addFeatures(features_PTNdiSurabaya_3);
var lyr_PTNdiSurabaya_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNdiSurabaya_3, 
                style: style_PTNdiSurabaya_3,
                popuplayertitle: 'PTN di Surabaya',
                interactive: true,
    title: 'PTN di Surabaya<br />\
    <img src="styles/legend/PTNdiSurabaya_3_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNdiSurabaya_3_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNdiSurabaya_3_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNdiSurabaya_3_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNdiSurabaya_3_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNdiSurabaya_3_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNdiSurabaya_3_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNdiSurabaya_3_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNdiSurabaya_3_8.png" /> UPNV Jatim<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Positron_1.setVisible(true);lyr_AksesibilitasJalanTiapUniv_2.setVisible(true);lyr_PTNdiSurabaya_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Positron_1,lyr_AksesibilitasJalanTiapUniv_2,lyr_PTNdiSurabaya_3];
lyr_AksesibilitasJalanTiapUniv_2.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNdiSurabaya_3.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Foto': 'Foto', 'Alamat': 'Alamat', 'Rangking QS WUR': 'Rangking QS WUR', 'Tahun Didirikan': 'Tahun Didirikan', 'Fakultas': 'Fakultas', });
lyr_AksesibilitasJalanTiapUniv_2.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNdiSurabaya_3.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Foto': 'ExternalResource', 'Alamat': 'TextEdit', 'Rangking QS WUR': 'TextEdit', 'Tahun Didirikan': 'TextEdit', 'Fakultas': 'TextEdit', });
lyr_AksesibilitasJalanTiapUniv_2.set('fieldLabels', {'fid': 'no label', 'Access': 'no label', });
lyr_PTNdiSurabaya_3.set('fieldLabels', {'fid': 'no label', 'Nama': 'inline label - always visible', 'Kampus': 'inline label - always visible', 'Foto': 'inline label - always visible', 'Alamat': 'inline label - always visible', 'Rangking QS WUR': 'inline label - always visible', 'Tahun Didirikan': 'inline label - always visible', 'Fakultas': 'inline label - always visible', });
lyr_PTNdiSurabaya_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});