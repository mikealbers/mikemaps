var wms_layers = [];


        var lyr_BingVirtualEarth_0 = new ol.layer.Tile({
            'title': 'Bing Virtual Earth',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://ecn.t3.tiles.virtualearth.net/tiles/a{q}.jpeg?g=1'
            })
        });
var format_Downtown_1 = new ol.format.GeoJSON();
var features_Downtown_1 = format_Downtown_1.readFeatures(json_Downtown_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Downtown_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Downtown_1.addFeatures(features_Downtown_1);
var lyr_Downtown_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Downtown_1, 
                style: style_Downtown_1,
                popuplayertitle: 'Downtown',
                interactive: true,
                title: '<img src="styles/legend/Downtown_1.png" /> Downtown'
            });
var format_Buildings_2 = new ol.format.GeoJSON();
var features_Buildings_2 = format_Buildings_2.readFeatures(json_Buildings_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buildings_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buildings_2.addFeatures(features_Buildings_2);
var lyr_Buildings_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buildings_2, 
                style: style_Buildings_2,
                popuplayertitle: 'Buildings',
                interactive: true,
                title: '<img src="styles/legend/Buildings_2.png" /> Buildings'
            });
var format_Streets_3 = new ol.format.GeoJSON();
var features_Streets_3 = format_Streets_3.readFeatures(json_Streets_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Streets_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Streets_3.addFeatures(features_Streets_3);
var lyr_Streets_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Streets_3, 
                style: style_Streets_3,
                popuplayertitle: 'Streets',
                interactive: true,
                title: '<img src="styles/legend/Streets_3.png" /> Streets'
            });
var format_Throughways_4 = new ol.format.GeoJSON();
var features_Throughways_4 = format_Throughways_4.readFeatures(json_Throughways_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Throughways_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Throughways_4.addFeatures(features_Throughways_4);
var lyr_Throughways_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Throughways_4, 
                style: style_Throughways_4,
                popuplayertitle: 'Throughways',
                interactive: true,
                title: '<img src="styles/legend/Throughways_4.png" /> Throughways'
            });

lyr_BingVirtualEarth_0.setVisible(true);lyr_Downtown_1.setVisible(true);lyr_Buildings_2.setVisible(true);lyr_Streets_3.setVisible(true);lyr_Throughways_4.setVisible(true);
var layersList = [lyr_BingVirtualEarth_0,lyr_Downtown_1,lyr_Buildings_2,lyr_Streets_3,lyr_Throughways_4];
lyr_Downtown_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID', 'BLDG_ID': 'BLDG_ID', 'STATE_ID': 'STATE_ID', 'BLDG_NUMB': 'BLDG_NUMB', 'BLDG_STAT': 'BLDG_STAT', 'BLDG_NAME': 'BLDG_NAME', 'BLDG_ADDR': 'BLDG_ADDR', 'BLDG_TYPE': 'BLDG_TYPE', 'BLDG_USE': 'BLDG_USE', 'BLDG_SQFT': 'BLDG_SQFT', 'SQFT_SRC': 'SQFT_SRC', 'NUM_STORY': 'NUM_STORY', 'STORY_SRC': 'STORY_SRC', 'UNITS_RES': 'UNITS_RES', 'UNITS_SRC': 'UNITS_SRC', 'OCCUP_CAP': 'OCCUP_CAP', 'OCCUP_SRC': 'OCCUP_SRC', 'ADA_ACCESS': 'ADA_ACCESS', 'YEAR_BUILT': 'YEAR_BUILT', 'STRUC_TYPE': 'STRUC_TYPE', 'STRUC_COND': 'STRUC_COND', 'SOURCE': 'SOURCE', 'SOURCE_REF': 'SOURCE_REF', 'AVG_HEIGHT': 'AVG_HEIGHT', 'MAX_HEIGHT': 'MAX_HEIGHT', 'MIN_HEIGHT': 'MIN_HEIGHT', 'HEIGHT_SRC': 'HEIGHT_SRC', 'SURF_ELEV': 'SURF_ELEV', 'SURF_OFF': 'SURF_OFF', 'SURF_ADJ': 'SURF_ADJ', 'SURF_SRC': 'SURF_SRC', 'ROOF_ELEV': 'ROOF_ELEV', 'ROOF_TYPE': 'ROOF_TYPE', 'ORIENT': 'ORIENT', 'VOLUME': 'VOLUME', 'CREATED_BY': 'CREATED_BY', 'CREATEDATE': 'CREATEDATE', 'MOD_NAME': 'MOD_NAME', 'MOD_DATE': 'MOD_DATE', 'FIELD_DATE': 'FIELD_DATE', 'REVIEW': 'REVIEW', 'NOTES': 'NOTES', 'SUBAREA': 'SUBAREA', 'WSUNIQUEID': 'WSUNIQUEID', 'BPS_BLDGID': 'BPS_BLDGID', 'LAT_CTR': 'LAT_CTR', 'LONG_CTR': 'LONG_CTR', 'PROPKEY': 'PROPKEY', 'EDIT_STAT': 'EDIT_STAT', 'DATA_SOURC': 'DATA_SOURC', 'Shape_Leng': 'Shape_Leng', 'RETIRED_BY': 'RETIRED_BY', 'RETIRED_DA': 'RETIRED_DA', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Buildings_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID', 'BLDG_ID': 'BLDG_ID', 'STATE_ID': 'STATE_ID', 'BLDG_NUMB': 'BLDG_NUMB', 'BLDG_STAT': 'BLDG_STAT', 'BLDG_NAME': 'BLDG_NAME', 'BLDG_ADDR': 'BLDG_ADDR', 'BLDG_TYPE': 'BLDG_TYPE', 'BLDG_USE': 'BLDG_USE', 'BLDG_SQFT': 'BLDG_SQFT', 'SQFT_SRC': 'SQFT_SRC', 'NUM_STORY': 'NUM_STORY', 'STORY_SRC': 'STORY_SRC', 'UNITS_RES': 'UNITS_RES', 'UNITS_SRC': 'UNITS_SRC', 'OCCUP_CAP': 'OCCUP_CAP', 'OCCUP_SRC': 'OCCUP_SRC', 'ADA_ACCESS': 'ADA_ACCESS', 'YEAR_BUILT': 'YEAR_BUILT', 'STRUC_TYPE': 'STRUC_TYPE', 'STRUC_COND': 'STRUC_COND', 'SOURCE': 'SOURCE', 'SOURCE_REF': 'SOURCE_REF', 'AVG_HEIGHT': 'AVG_HEIGHT', 'MAX_HEIGHT': 'MAX_HEIGHT', 'MIN_HEIGHT': 'MIN_HEIGHT', 'HEIGHT_SRC': 'HEIGHT_SRC', 'SURF_ELEV': 'SURF_ELEV', 'SURF_OFF': 'SURF_OFF', 'SURF_ADJ': 'SURF_ADJ', 'SURF_SRC': 'SURF_SRC', 'ROOF_ELEV': 'ROOF_ELEV', 'ROOF_TYPE': 'ROOF_TYPE', 'ORIENT': 'ORIENT', 'VOLUME': 'VOLUME', 'CREATED_BY': 'CREATED_BY', 'CREATEDATE': 'CREATEDATE', 'MOD_NAME': 'MOD_NAME', 'MOD_DATE': 'MOD_DATE', 'FIELD_DATE': 'FIELD_DATE', 'REVIEW': 'REVIEW', 'NOTES': 'NOTES', 'SUBAREA': 'SUBAREA', 'WSUNIQUEID': 'WSUNIQUEID', 'BPS_BLDGID': 'BPS_BLDGID', 'LAT_CTR': 'LAT_CTR', 'LONG_CTR': 'LONG_CTR', 'PROPKEY': 'PROPKEY', 'EDIT_STAT': 'EDIT_STAT', 'DATA_SOURC': 'DATA_SOURC', 'Shape_Leng': 'Shape_Leng', 'RETIRED_BY': 'RETIRED_BY', 'RETIRED_DA': 'RETIRED_DA', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Streets_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID', 'LENGTH': 'LENGTH', 'LOCALID': 'LOCALID', 'ZERO': 'ZERO', 'PREFIX': 'PREFIX', 'STREETNAME': 'STREETNAME', 'FTYPE': 'FTYPE', 'DIRECTION': 'DIRECTION', 'LEFTADD1': 'LEFTADD1', 'LEFTADD2': 'LEFTADD2', 'RGTADD1': 'RGTADD1', 'RGTADD2': 'RGTADD2', 'LEFTZIP': 'LEFTZIP', 'RIGHTZIP': 'RIGHTZIP', 'TYPE': 'TYPE', 'LCOUNTY': 'LCOUNTY', 'RCOUNTY': 'RCOUNTY', 'LCITY': 'LCITY', 'RCITY': 'RCITY', 'SUFFIX': 'SUFFIX', 'FULL_NAME': 'FULL_NAME', 'SIDE': 'SIDE', 'SOURCE': 'SOURCE', 'CFCC': 'CFCC', 'SUBAREA': 'SUBAREA', 'STRUC_TYPE': 'STRUC_TYPE', 'LEFT_JUR': 'LEFT_JUR', 'RIGHT_JUR': 'RIGHT_JUR', 'PRI_NM_ID': 'PRI_NM_ID', 'LFT_NM_ID': 'LFT_NM_ID', 'RGT_NM_ID': 'RGT_NM_ID', 'BTM_SEG_ID': 'BTM_SEG_ID', 'PDX_F_NODE': 'PDX_F_NODE', 'PDX_T_NODE': 'PDX_T_NODE', 'UPD_DATE': 'UPD_DATE', 'CREATE_DAT': 'CREATE_DAT', 'F_ZLEV': 'F_ZLEV', 'T_ZLEV': 'T_ZLEV', 'Shape_Leng': 'Shape_Leng', 'Shape_Length': 'Shape_Length', });
lyr_Throughways_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Downtown_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'Range', 'BLDG_ID': 'TextEdit', 'STATE_ID': 'TextEdit', 'BLDG_NUMB': 'Range', 'BLDG_STAT': 'TextEdit', 'BLDG_NAME': 'TextEdit', 'BLDG_ADDR': 'TextEdit', 'BLDG_TYPE': 'TextEdit', 'BLDG_USE': 'TextEdit', 'BLDG_SQFT': 'Range', 'SQFT_SRC': 'TextEdit', 'NUM_STORY': 'Range', 'STORY_SRC': 'TextEdit', 'UNITS_RES': 'Range', 'UNITS_SRC': 'TextEdit', 'OCCUP_CAP': 'Range', 'OCCUP_SRC': 'TextEdit', 'ADA_ACCESS': 'TextEdit', 'YEAR_BUILT': 'Range', 'STRUC_TYPE': 'TextEdit', 'STRUC_COND': 'TextEdit', 'SOURCE': 'TextEdit', 'SOURCE_REF': 'TextEdit', 'AVG_HEIGHT': 'TextEdit', 'MAX_HEIGHT': 'TextEdit', 'MIN_HEIGHT': 'TextEdit', 'HEIGHT_SRC': 'TextEdit', 'SURF_ELEV': 'TextEdit', 'SURF_OFF': 'TextEdit', 'SURF_ADJ': 'TextEdit', 'SURF_SRC': 'TextEdit', 'ROOF_ELEV': 'TextEdit', 'ROOF_TYPE': 'TextEdit', 'ORIENT': 'TextEdit', 'VOLUME': 'Range', 'CREATED_BY': 'TextEdit', 'CREATEDATE': 'DateTime', 'MOD_NAME': 'TextEdit', 'MOD_DATE': 'DateTime', 'FIELD_DATE': 'DateTime', 'REVIEW': 'TextEdit', 'NOTES': 'TextEdit', 'SUBAREA': 'TextEdit', 'WSUNIQUEID': 'TextEdit', 'BPS_BLDGID': 'Range', 'LAT_CTR': 'TextEdit', 'LONG_CTR': 'TextEdit', 'PROPKEY': 'Range', 'EDIT_STAT': 'TextEdit', 'DATA_SOURC': 'TextEdit', 'Shape_Leng': 'TextEdit', 'RETIRED_BY': 'TextEdit', 'RETIRED_DA': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Buildings_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'Range', 'BLDG_ID': 'TextEdit', 'STATE_ID': 'TextEdit', 'BLDG_NUMB': 'Range', 'BLDG_STAT': 'TextEdit', 'BLDG_NAME': 'TextEdit', 'BLDG_ADDR': 'TextEdit', 'BLDG_TYPE': 'TextEdit', 'BLDG_USE': 'TextEdit', 'BLDG_SQFT': 'Range', 'SQFT_SRC': 'TextEdit', 'NUM_STORY': 'Range', 'STORY_SRC': 'TextEdit', 'UNITS_RES': 'Range', 'UNITS_SRC': 'TextEdit', 'OCCUP_CAP': 'Range', 'OCCUP_SRC': 'TextEdit', 'ADA_ACCESS': 'TextEdit', 'YEAR_BUILT': 'Range', 'STRUC_TYPE': 'TextEdit', 'STRUC_COND': 'TextEdit', 'SOURCE': 'TextEdit', 'SOURCE_REF': 'TextEdit', 'AVG_HEIGHT': 'TextEdit', 'MAX_HEIGHT': 'TextEdit', 'MIN_HEIGHT': 'TextEdit', 'HEIGHT_SRC': 'TextEdit', 'SURF_ELEV': 'TextEdit', 'SURF_OFF': 'TextEdit', 'SURF_ADJ': 'TextEdit', 'SURF_SRC': 'TextEdit', 'ROOF_ELEV': 'TextEdit', 'ROOF_TYPE': 'TextEdit', 'ORIENT': 'TextEdit', 'VOLUME': 'Range', 'CREATED_BY': 'TextEdit', 'CREATEDATE': 'DateTime', 'MOD_NAME': 'TextEdit', 'MOD_DATE': 'DateTime', 'FIELD_DATE': 'DateTime', 'REVIEW': 'TextEdit', 'NOTES': 'TextEdit', 'SUBAREA': 'TextEdit', 'WSUNIQUEID': 'TextEdit', 'BPS_BLDGID': 'Range', 'LAT_CTR': 'TextEdit', 'LONG_CTR': 'TextEdit', 'PROPKEY': 'Range', 'EDIT_STAT': 'TextEdit', 'DATA_SOURC': 'TextEdit', 'Shape_Leng': 'TextEdit', 'RETIRED_BY': 'TextEdit', 'RETIRED_DA': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Streets_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'Range', 'LENGTH': 'TextEdit', 'LOCALID': 'Range', 'ZERO': 'Range', 'PREFIX': 'TextEdit', 'STREETNAME': 'TextEdit', 'FTYPE': 'TextEdit', 'DIRECTION': 'Range', 'LEFTADD1': 'Range', 'LEFTADD2': 'Range', 'RGTADD1': 'Range', 'RGTADD2': 'Range', 'LEFTZIP': 'TextEdit', 'RIGHTZIP': 'TextEdit', 'TYPE': 'Range', 'LCOUNTY': 'TextEdit', 'RCOUNTY': 'TextEdit', 'LCITY': 'TextEdit', 'RCITY': 'TextEdit', 'SUFFIX': 'TextEdit', 'FULL_NAME': 'TextEdit', 'SIDE': 'Range', 'SOURCE': 'TextEdit', 'CFCC': 'TextEdit', 'SUBAREA': 'TextEdit', 'STRUC_TYPE': 'Range', 'LEFT_JUR': 'TextEdit', 'RIGHT_JUR': 'TextEdit', 'PRI_NM_ID': 'Range', 'LFT_NM_ID': 'Range', 'RGT_NM_ID': 'Range', 'BTM_SEG_ID': 'TextEdit', 'PDX_F_NODE': 'Range', 'PDX_T_NODE': 'Range', 'UPD_DATE': 'DateTime', 'CREATE_DAT': 'DateTime', 'F_ZLEV': 'Range', 'T_ZLEV': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_Throughways_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Downtown_1.set('fieldLabels', {'OBJECTID': 'no label', 'OBJECTID_1': 'no label', 'BLDG_ID': 'no label', 'STATE_ID': 'no label', 'BLDG_NUMB': 'no label', 'BLDG_STAT': 'no label', 'BLDG_NAME': 'no label', 'BLDG_ADDR': 'no label', 'BLDG_TYPE': 'no label', 'BLDG_USE': 'no label', 'BLDG_SQFT': 'no label', 'SQFT_SRC': 'no label', 'NUM_STORY': 'no label', 'STORY_SRC': 'no label', 'UNITS_RES': 'no label', 'UNITS_SRC': 'no label', 'OCCUP_CAP': 'no label', 'OCCUP_SRC': 'no label', 'ADA_ACCESS': 'no label', 'YEAR_BUILT': 'no label', 'STRUC_TYPE': 'no label', 'STRUC_COND': 'no label', 'SOURCE': 'no label', 'SOURCE_REF': 'no label', 'AVG_HEIGHT': 'no label', 'MAX_HEIGHT': 'no label', 'MIN_HEIGHT': 'no label', 'HEIGHT_SRC': 'no label', 'SURF_ELEV': 'no label', 'SURF_OFF': 'no label', 'SURF_ADJ': 'no label', 'SURF_SRC': 'no label', 'ROOF_ELEV': 'no label', 'ROOF_TYPE': 'no label', 'ORIENT': 'no label', 'VOLUME': 'no label', 'CREATED_BY': 'no label', 'CREATEDATE': 'no label', 'MOD_NAME': 'no label', 'MOD_DATE': 'no label', 'FIELD_DATE': 'no label', 'REVIEW': 'no label', 'NOTES': 'no label', 'SUBAREA': 'no label', 'WSUNIQUEID': 'no label', 'BPS_BLDGID': 'no label', 'LAT_CTR': 'no label', 'LONG_CTR': 'no label', 'PROPKEY': 'no label', 'EDIT_STAT': 'no label', 'DATA_SOURC': 'no label', 'Shape_Leng': 'no label', 'RETIRED_BY': 'no label', 'RETIRED_DA': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Buildings_2.set('fieldLabels', {'OBJECTID': 'no label', 'OBJECTID_1': 'no label', 'BLDG_ID': 'no label', 'STATE_ID': 'no label', 'BLDG_NUMB': 'no label', 'BLDG_STAT': 'no label', 'BLDG_NAME': 'no label', 'BLDG_ADDR': 'no label', 'BLDG_TYPE': 'no label', 'BLDG_USE': 'no label', 'BLDG_SQFT': 'no label', 'SQFT_SRC': 'no label', 'NUM_STORY': 'no label', 'STORY_SRC': 'no label', 'UNITS_RES': 'no label', 'UNITS_SRC': 'no label', 'OCCUP_CAP': 'no label', 'OCCUP_SRC': 'no label', 'ADA_ACCESS': 'no label', 'YEAR_BUILT': 'no label', 'STRUC_TYPE': 'no label', 'STRUC_COND': 'no label', 'SOURCE': 'no label', 'SOURCE_REF': 'no label', 'AVG_HEIGHT': 'no label', 'MAX_HEIGHT': 'no label', 'MIN_HEIGHT': 'no label', 'HEIGHT_SRC': 'no label', 'SURF_ELEV': 'no label', 'SURF_OFF': 'no label', 'SURF_ADJ': 'no label', 'SURF_SRC': 'no label', 'ROOF_ELEV': 'no label', 'ROOF_TYPE': 'no label', 'ORIENT': 'no label', 'VOLUME': 'no label', 'CREATED_BY': 'no label', 'CREATEDATE': 'no label', 'MOD_NAME': 'no label', 'MOD_DATE': 'no label', 'FIELD_DATE': 'no label', 'REVIEW': 'no label', 'NOTES': 'no label', 'SUBAREA': 'no label', 'WSUNIQUEID': 'no label', 'BPS_BLDGID': 'no label', 'LAT_CTR': 'no label', 'LONG_CTR': 'no label', 'PROPKEY': 'no label', 'EDIT_STAT': 'no label', 'DATA_SOURC': 'no label', 'Shape_Leng': 'no label', 'RETIRED_BY': 'no label', 'RETIRED_DA': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Streets_3.set('fieldLabels', {'OBJECTID': 'no label', 'OBJECTID_1': 'no label', 'LENGTH': 'no label', 'LOCALID': 'no label', 'ZERO': 'no label', 'PREFIX': 'no label', 'STREETNAME': 'no label', 'FTYPE': 'no label', 'DIRECTION': 'no label', 'LEFTADD1': 'no label', 'LEFTADD2': 'no label', 'RGTADD1': 'no label', 'RGTADD2': 'no label', 'LEFTZIP': 'no label', 'RIGHTZIP': 'no label', 'TYPE': 'no label', 'LCOUNTY': 'no label', 'RCOUNTY': 'no label', 'LCITY': 'no label', 'RCITY': 'no label', 'SUFFIX': 'no label', 'FULL_NAME': 'no label', 'SIDE': 'no label', 'SOURCE': 'no label', 'CFCC': 'no label', 'SUBAREA': 'no label', 'STRUC_TYPE': 'no label', 'LEFT_JUR': 'no label', 'RIGHT_JUR': 'no label', 'PRI_NM_ID': 'no label', 'LFT_NM_ID': 'no label', 'RGT_NM_ID': 'no label', 'BTM_SEG_ID': 'no label', 'PDX_F_NODE': 'no label', 'PDX_T_NODE': 'no label', 'UPD_DATE': 'no label', 'CREATE_DAT': 'no label', 'F_ZLEV': 'no label', 'T_ZLEV': 'no label', 'Shape_Leng': 'no label', 'Shape_Length': 'no label', });
lyr_Throughways_4.set('fieldLabels', {'OBJECTID': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Throughways_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});