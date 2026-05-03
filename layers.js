var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_kalimantan_fix_1 = new ol.format.GeoJSON();
var features_kalimantan_fix_1 = format_kalimantan_fix_1.readFeatures(json_kalimantan_fix_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kalimantan_fix_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kalimantan_fix_1.addFeatures(features_kalimantan_fix_1);
var lyr_kalimantan_fix_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kalimantan_fix_1, 
                style: style_kalimantan_fix_1,
                popuplayertitle: 'kalimantan_fix',
                interactive: true,
                title: '<img src="styles/legend/kalimantan_fix_1.png" /> kalimantan_fix'
            });
var format_INDEKS_RBI_250_2 = new ol.format.GeoJSON();
var features_INDEKS_RBI_250_2 = format_INDEKS_RBI_250_2.readFeatures(json_INDEKS_RBI_250_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INDEKS_RBI_250_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INDEKS_RBI_250_2.addFeatures(features_INDEKS_RBI_250_2);
var lyr_INDEKS_RBI_250_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INDEKS_RBI_250_2, 
                style: style_INDEKS_RBI_250_2,
                popuplayertitle: 'INDEKS_RBI_250',
                interactive: true,
                title: '<img src="styles/legend/INDEKS_RBI_250_2.png" /> INDEKS_RBI_250'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_kalimantan_fix_1.setVisible(true);lyr_INDEKS_RBI_250_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_kalimantan_fix_1,lyr_INDEKS_RBI_250_2];
lyr_kalimantan_fix_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KDPPUM': 'KDPPUM', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_INDEKS_RBI_250_2.set('fieldAliases', {'REGION': 'REGION', 'nomor_lemb': 'nomor_lemb', 'NM_LEMB': 'NM_LEMB', 'KABUPATEN': 'KABUPATEN', 'KAB_KODE': 'KAB_KODE', 'PROVINSI': 'PROVINSI', 'NEGARA': 'NEGARA', 'editor': 'editor', 'KAB': 'KAB', 'PROV': 'PROV', 'NP_backup': 'NP_backup', 'PENGEDIT': 'PENGEDIT', 'NAMA_PETA': 'NAMA_PETA', 'NM_LEMB_1': 'NM_LEMB_1', 'NAMAPETA': 'NAMAPETA', });
lyr_kalimantan_fix_1.set('fieldImages', {'OBJECTID': '', 'KDPPUM': '', 'WADMPR': '', 'WIADPR': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_INDEKS_RBI_250_2.set('fieldImages', {'REGION': 'TextEdit', 'nomor_lemb': 'TextEdit', 'NM_LEMB': 'TextEdit', 'KABUPATEN': 'TextEdit', 'KAB_KODE': 'TextEdit', 'PROVINSI': 'TextEdit', 'NEGARA': 'TextEdit', 'editor': 'TextEdit', 'KAB': 'TextEdit', 'PROV': 'TextEdit', 'NP_backup': 'TextEdit', 'PENGEDIT': 'TextEdit', 'NAMA_PETA': 'TextEdit', 'NM_LEMB_1': 'TextEdit', 'NAMAPETA': 'TextEdit', });
lyr_kalimantan_fix_1.set('fieldLabels', {'OBJECTID': 'no label', 'KDPPUM': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_INDEKS_RBI_250_2.set('fieldLabels', {'REGION': 'no label', 'nomor_lemb': 'no label', 'NM_LEMB': 'no label', 'KABUPATEN': 'no label', 'KAB_KODE': 'no label', 'PROVINSI': 'no label', 'NEGARA': 'no label', 'editor': 'no label', 'KAB': 'no label', 'PROV': 'inline label - always visible', 'NP_backup': 'no label', 'PENGEDIT': 'no label', 'NAMA_PETA': 'no label', 'NM_LEMB_1': 'no label', 'NAMAPETA': 'no label', });
lyr_INDEKS_RBI_250_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});