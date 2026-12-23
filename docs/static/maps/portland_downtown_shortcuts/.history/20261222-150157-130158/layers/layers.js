var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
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
                interactive: false,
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
                interactive: false,
                title: '<img src="styles/legend/Streets_3.png" /> Streets'
            });
var format_Shortcuts_FinalShortcut_Buffer_4 = new ol.format.GeoJSON();
var features_Shortcuts_FinalShortcut_Buffer_4 = format_Shortcuts_FinalShortcut_Buffer_4.readFeatures(json_Shortcuts_FinalShortcut_Buffer_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Shortcuts_FinalShortcut_Buffer_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Shortcuts_FinalShortcut_Buffer_4.addFeatures(features_Shortcuts_FinalShortcut_Buffer_4);
var lyr_Shortcuts_FinalShortcut_Buffer_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Shortcuts_FinalShortcut_Buffer_4, 
                style: style_Shortcuts_FinalShortcut_Buffer_4,
                popuplayertitle: 'Shortcuts_Final — Shortcut_Buffer',
                interactive: false,
                title: '<img src="styles/legend/Shortcuts_FinalShortcut_Buffer_4.png" /> Shortcuts_Final — Shortcut_Buffer'
            });
var format_Throughways_5 = new ol.format.GeoJSON();
var features_Throughways_5 = format_Throughways_5.readFeatures(json_Throughways_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Throughways_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Throughways_5.addFeatures(features_Throughways_5);
var lyr_Throughways_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Throughways_5, 
                style: style_Throughways_5,
                popuplayertitle: 'Throughways',
                interactive: false,
                title: '<img src="styles/legend/Throughways_5.png" /> Throughways'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Downtown_1.setVisible(true);lyr_Buildings_2.setVisible(true);lyr_Streets_3.setVisible(true);lyr_Shortcuts_FinalShortcut_Buffer_4.setVisible(true);lyr_Throughways_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Downtown_1,lyr_Buildings_2,lyr_Streets_3,lyr_Shortcuts_FinalShortcut_Buffer_4,lyr_Throughways_5];
lyr_Downtown_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID', 'BLDG_ID': 'BLDG_ID', 'STATE_ID': 'STATE_ID', 'BLDG_NUMB': 'BLDG_NUMB', 'BLDG_STAT': 'BLDG_STAT', 'BLDG_NAME': 'BLDG_NAME', 'BLDG_ADDR': 'BLDG_ADDR', 'BLDG_TYPE': 'BLDG_TYPE', 'BLDG_USE': 'BLDG_USE', 'BLDG_SQFT': 'BLDG_SQFT', 'SQFT_SRC': 'SQFT_SRC', 'NUM_STORY': 'NUM_STORY', 'STORY_SRC': 'STORY_SRC', 'UNITS_RES': 'UNITS_RES', 'UNITS_SRC': 'UNITS_SRC', 'OCCUP_CAP': 'OCCUP_CAP', 'OCCUP_SRC': 'OCCUP_SRC', 'ADA_ACCESS': 'ADA_ACCESS', 'YEAR_BUILT': 'YEAR_BUILT', 'STRUC_TYPE': 'STRUC_TYPE', 'STRUC_COND': 'STRUC_COND', 'SOURCE': 'SOURCE', 'SOURCE_REF': 'SOURCE_REF', 'AVG_HEIGHT': 'AVG_HEIGHT', 'MAX_HEIGHT': 'MAX_HEIGHT', 'MIN_HEIGHT': 'MIN_HEIGHT', 'HEIGHT_SRC': 'HEIGHT_SRC', 'SURF_ELEV': 'SURF_ELEV', 'SURF_OFF': 'SURF_OFF', 'SURF_ADJ': 'SURF_ADJ', 'SURF_SRC': 'SURF_SRC', 'ROOF_ELEV': 'ROOF_ELEV', 'ROOF_TYPE': 'ROOF_TYPE', 'ORIENT': 'ORIENT', 'VOLUME': 'VOLUME', 'CREATED_BY': 'CREATED_BY', 'CREATEDATE': 'CREATEDATE', 'MOD_NAME': 'MOD_NAME', 'MOD_DATE': 'MOD_DATE', 'FIELD_DATE': 'FIELD_DATE', 'REVIEW': 'REVIEW', 'NOTES': 'NOTES', 'SUBAREA': 'SUBAREA', 'WSUNIQUEID': 'WSUNIQUEID', 'BPS_BLDGID': 'BPS_BLDGID', 'LAT_CTR': 'LAT_CTR', 'LONG_CTR': 'LONG_CTR', 'PROPKEY': 'PROPKEY', 'EDIT_STAT': 'EDIT_STAT', 'DATA_SOURC': 'DATA_SOURC', 'Shape_Leng': 'Shape_Leng', 'RETIRED_BY': 'RETIRED_BY', 'RETIRED_DA': 'RETIRED_DA', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Buildings_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID', 'BLDG_ID': 'BLDG_ID', 'STATE_ID': 'STATE_ID', 'BLDG_NUMB': 'BLDG_NUMB', 'BLDG_STAT': 'BLDG_STAT', 'BLDG_NAME': 'BLDG_NAME', 'BLDG_ADDR': 'BLDG_ADDR', 'BLDG_TYPE': 'BLDG_TYPE', 'BLDG_USE': 'BLDG_USE', 'BLDG_SQFT': 'BLDG_SQFT', 'SQFT_SRC': 'SQFT_SRC', 'NUM_STORY': 'NUM_STORY', 'STORY_SRC': 'STORY_SRC', 'UNITS_RES': 'UNITS_RES', 'UNITS_SRC': 'UNITS_SRC', 'OCCUP_CAP': 'OCCUP_CAP', 'OCCUP_SRC': 'OCCUP_SRC', 'ADA_ACCESS': 'ADA_ACCESS', 'YEAR_BUILT': 'YEAR_BUILT', 'STRUC_TYPE': 'STRUC_TYPE', 'STRUC_COND': 'STRUC_COND', 'SOURCE': 'SOURCE', 'SOURCE_REF': 'SOURCE_REF', 'AVG_HEIGHT': 'AVG_HEIGHT', 'MAX_HEIGHT': 'MAX_HEIGHT', 'MIN_HEIGHT': 'MIN_HEIGHT', 'HEIGHT_SRC': 'HEIGHT_SRC', 'SURF_ELEV': 'SURF_ELEV', 'SURF_OFF': 'SURF_OFF', 'SURF_ADJ': 'SURF_ADJ', 'SURF_SRC': 'SURF_SRC', 'ROOF_ELEV': 'ROOF_ELEV', 'ROOF_TYPE': 'ROOF_TYPE', 'ORIENT': 'ORIENT', 'VOLUME': 'VOLUME', 'CREATED_BY': 'CREATED_BY', 'CREATEDATE': 'CREATEDATE', 'MOD_NAME': 'MOD_NAME', 'MOD_DATE': 'MOD_DATE', 'FIELD_DATE': 'FIELD_DATE', 'REVIEW': 'REVIEW', 'NOTES': 'NOTES', 'SUBAREA': 'SUBAREA', 'WSUNIQUEID': 'WSUNIQUEID', 'BPS_BLDGID': 'BPS_BLDGID', 'LAT_CTR': 'LAT_CTR', 'LONG_CTR': 'LONG_CTR', 'PROPKEY': 'PROPKEY', 'EDIT_STAT': 'EDIT_STAT', 'DATA_SOURC': 'DATA_SOURC', 'Shape_Leng': 'Shape_Leng', 'RETIRED_BY': 'RETIRED_BY', 'RETIRED_DA': 'RETIRED_DA', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Streets_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OBJECTID_1': 'OBJECTID', 'LENGTH': 'LENGTH', 'LOCALID': 'LOCALID', 'ZERO': 'ZERO', 'PREFIX': 'PREFIX', 'STREETNAME': 'STREETNAME', 'FTYPE': 'FTYPE', 'DIRECTION': 'DIRECTION', 'LEFTADD1': 'LEFTADD1', 'LEFTADD2': 'LEFTADD2', 'RGTADD1': 'RGTADD1', 'RGTADD2': 'RGTADD2', 'LEFTZIP': 'LEFTZIP', 'RIGHTZIP': 'RIGHTZIP', 'TYPE': 'TYPE', 'LCOUNTY': 'LCOUNTY', 'RCOUNTY': 'RCOUNTY', 'LCITY': 'LCITY', 'RCITY': 'RCITY', 'SUFFIX': 'SUFFIX', 'FULL_NAME': 'FULL_NAME', 'SIDE': 'SIDE', 'SOURCE': 'SOURCE', 'CFCC': 'CFCC', 'SUBAREA': 'SUBAREA', 'STRUC_TYPE': 'STRUC_TYPE', 'LEFT_JUR': 'LEFT_JUR', 'RIGHT_JUR': 'RIGHT_JUR', 'PRI_NM_ID': 'PRI_NM_ID', 'LFT_NM_ID': 'LFT_NM_ID', 'RGT_NM_ID': 'RGT_NM_ID', 'BTM_SEG_ID': 'BTM_SEG_ID', 'PDX_F_NODE': 'PDX_F_NODE', 'PDX_T_NODE': 'PDX_T_NODE', 'UPD_DATE': 'UPD_DATE', 'CREATE_DAT': 'CREATE_DAT', 'F_ZLEV': 'F_ZLEV', 'T_ZLEV': 'T_ZLEV', 'Shape_Leng': 'Shape_Leng', 'Shape_Length': 'Shape_Length', });
lyr_Shortcuts_FinalShortcut_Buffer_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Elevation': 'Elevation', 'Note': 'Note', 'Time': 'Time', 'BUFF_DIST': 'BUFF_DIST', 'ORIG_FID': 'ORIG_FID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Throughways_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Downtown_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'Range', 'BLDG_ID': 'TextEdit', 'STATE_ID': 'TextEdit', 'BLDG_NUMB': 'Range', 'BLDG_STAT': 'TextEdit', 'BLDG_NAME': 'TextEdit', 'BLDG_ADDR': 'TextEdit', 'BLDG_TYPE': 'TextEdit', 'BLDG_USE': 'TextEdit', 'BLDG_SQFT': 'Range', 'SQFT_SRC': 'TextEdit', 'NUM_STORY': 'Range', 'STORY_SRC': 'TextEdit', 'UNITS_RES': 'Range', 'UNITS_SRC': 'TextEdit', 'OCCUP_CAP': 'Range', 'OCCUP_SRC': 'TextEdit', 'ADA_ACCESS': 'TextEdit', 'YEAR_BUILT': 'Range', 'STRUC_TYPE': 'TextEdit', 'STRUC_COND': 'TextEdit', 'SOURCE': 'TextEdit', 'SOURCE_REF': 'TextEdit', 'AVG_HEIGHT': 'TextEdit', 'MAX_HEIGHT': 'TextEdit', 'MIN_HEIGHT': 'TextEdit', 'HEIGHT_SRC': 'TextEdit', 'SURF_ELEV': 'TextEdit', 'SURF_OFF': 'TextEdit', 'SURF_ADJ': 'TextEdit', 'SURF_SRC': 'TextEdit', 'ROOF_ELEV': 'TextEdit', 'ROOF_TYPE': 'TextEdit', 'ORIENT': 'TextEdit', 'VOLUME': 'Range', 'CREATED_BY': 'TextEdit', 'CREATEDATE': 'DateTime', 'MOD_NAME': 'TextEdit', 'MOD_DATE': 'DateTime', 'FIELD_DATE': 'DateTime', 'REVIEW': 'TextEdit', 'NOTES': 'TextEdit', 'SUBAREA': 'TextEdit', 'WSUNIQUEID': 'TextEdit', 'BPS_BLDGID': 'Range', 'LAT_CTR': 'TextEdit', 'LONG_CTR': 'TextEdit', 'PROPKEY': 'Range', 'EDIT_STAT': 'TextEdit', 'DATA_SOURC': 'TextEdit', 'Shape_Leng': 'TextEdit', 'RETIRED_BY': 'TextEdit', 'RETIRED_DA': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Buildings_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'Range', 'BLDG_ID': 'TextEdit', 'STATE_ID': 'TextEdit', 'BLDG_NUMB': 'Range', 'BLDG_STAT': 'TextEdit', 'BLDG_NAME': 'TextEdit', 'BLDG_ADDR': 'TextEdit', 'BLDG_TYPE': 'TextEdit', 'BLDG_USE': 'TextEdit', 'BLDG_SQFT': 'Range', 'SQFT_SRC': 'TextEdit', 'NUM_STORY': 'Range', 'STORY_SRC': 'TextEdit', 'UNITS_RES': 'Range', 'UNITS_SRC': 'TextEdit', 'OCCUP_CAP': 'Range', 'OCCUP_SRC': 'TextEdit', 'ADA_ACCESS': 'TextEdit', 'YEAR_BUILT': 'Range', 'STRUC_TYPE': 'TextEdit', 'STRUC_COND': 'TextEdit', 'SOURCE': 'TextEdit', 'SOURCE_REF': 'TextEdit', 'AVG_HEIGHT': 'TextEdit', 'MAX_HEIGHT': 'TextEdit', 'MIN_HEIGHT': 'TextEdit', 'HEIGHT_SRC': 'TextEdit', 'SURF_ELEV': 'TextEdit', 'SURF_OFF': 'TextEdit', 'SURF_ADJ': 'TextEdit', 'SURF_SRC': 'TextEdit', 'ROOF_ELEV': 'TextEdit', 'ROOF_TYPE': 'TextEdit', 'ORIENT': 'TextEdit', 'VOLUME': 'Range', 'CREATED_BY': 'TextEdit', 'CREATEDATE': 'DateTime', 'MOD_NAME': 'TextEdit', 'MOD_DATE': 'DateTime', 'FIELD_DATE': 'DateTime', 'REVIEW': 'TextEdit', 'NOTES': 'TextEdit', 'SUBAREA': 'TextEdit', 'WSUNIQUEID': 'TextEdit', 'BPS_BLDGID': 'Range', 'LAT_CTR': 'TextEdit', 'LONG_CTR': 'TextEdit', 'PROPKEY': 'Range', 'EDIT_STAT': 'TextEdit', 'DATA_SOURC': 'TextEdit', 'Shape_Leng': 'TextEdit', 'RETIRED_BY': 'TextEdit', 'RETIRED_DA': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Streets_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'OBJECTID_1': 'Range', 'LENGTH': 'TextEdit', 'LOCALID': 'Range', 'ZERO': 'Range', 'PREFIX': 'TextEdit', 'STREETNAME': 'TextEdit', 'FTYPE': 'TextEdit', 'DIRECTION': 'Range', 'LEFTADD1': 'Range', 'LEFTADD2': 'Range', 'RGTADD1': 'Range', 'RGTADD2': 'Range', 'LEFTZIP': 'TextEdit', 'RIGHTZIP': 'TextEdit', 'TYPE': 'Range', 'LCOUNTY': 'TextEdit', 'RCOUNTY': 'TextEdit', 'LCITY': 'TextEdit', 'RCITY': 'TextEdit', 'SUFFIX': 'TextEdit', 'FULL_NAME': 'TextEdit', 'SIDE': 'Range', 'SOURCE': 'TextEdit', 'CFCC': 'TextEdit', 'SUBAREA': 'TextEdit', 'STRUC_TYPE': 'Range', 'LEFT_JUR': 'TextEdit', 'RIGHT_JUR': 'TextEdit', 'PRI_NM_ID': 'Range', 'LFT_NM_ID': 'Range', 'RGT_NM_ID': 'Range', 'BTM_SEG_ID': 'TextEdit', 'PDX_F_NODE': 'Range', 'PDX_T_NODE': 'Range', 'UPD_DATE': 'DateTime', 'CREATE_DAT': 'DateTime', 'F_ZLEV': 'Range', 'T_ZLEV': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_Shortcuts_FinalShortcut_Buffer_4.set('fieldImages', {'OBJECTID': '', 'Elevation': '', 'Note': '', 'Time': '', 'BUFF_DIST': '', 'ORIG_FID': '', 'Shape_Length': '', 'Shape_Area': '', });
lyr_Throughways_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Downtown_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'OBJECTID_1': 'hidden field', 'BLDG_ID': 'hidden field', 'STATE_ID': 'hidden field', 'BLDG_NUMB': 'hidden field', 'BLDG_STAT': 'hidden field', 'BLDG_NAME': 'hidden field', 'BLDG_ADDR': 'hidden field', 'BLDG_TYPE': 'hidden field', 'BLDG_USE': 'hidden field', 'BLDG_SQFT': 'hidden field', 'SQFT_SRC': 'hidden field', 'NUM_STORY': 'hidden field', 'STORY_SRC': 'hidden field', 'UNITS_RES': 'hidden field', 'UNITS_SRC': 'hidden field', 'OCCUP_CAP': 'hidden field', 'OCCUP_SRC': 'hidden field', 'ADA_ACCESS': 'hidden field', 'YEAR_BUILT': 'hidden field', 'STRUC_TYPE': 'hidden field', 'STRUC_COND': 'hidden field', 'SOURCE': 'hidden field', 'SOURCE_REF': 'hidden field', 'AVG_HEIGHT': 'hidden field', 'MAX_HEIGHT': 'hidden field', 'MIN_HEIGHT': 'hidden field', 'HEIGHT_SRC': 'hidden field', 'SURF_ELEV': 'hidden field', 'SURF_OFF': 'hidden field', 'SURF_ADJ': 'hidden field', 'SURF_SRC': 'hidden field', 'ROOF_ELEV': 'hidden field', 'ROOF_TYPE': 'hidden field', 'ORIENT': 'hidden field', 'VOLUME': 'hidden field', 'CREATED_BY': 'hidden field', 'CREATEDATE': 'hidden field', 'MOD_NAME': 'hidden field', 'MOD_DATE': 'hidden field', 'FIELD_DATE': 'hidden field', 'REVIEW': 'hidden field', 'NOTES': 'hidden field', 'SUBAREA': 'hidden field', 'WSUNIQUEID': 'hidden field', 'BPS_BLDGID': 'hidden field', 'LAT_CTR': 'hidden field', 'LONG_CTR': 'hidden field', 'PROPKEY': 'hidden field', 'EDIT_STAT': 'hidden field', 'DATA_SOURC': 'hidden field', 'Shape_Leng': 'hidden field', 'RETIRED_BY': 'hidden field', 'RETIRED_DA': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_Buildings_2.set('fieldLabels', {'OBJECTID': 'hidden field', 'OBJECTID_1': 'hidden field', 'BLDG_ID': 'hidden field', 'STATE_ID': 'hidden field', 'BLDG_NUMB': 'hidden field', 'BLDG_STAT': 'hidden field', 'BLDG_NAME': 'no label', 'BLDG_ADDR': 'hidden field', 'BLDG_TYPE': 'hidden field', 'BLDG_USE': 'no label', 'BLDG_SQFT': 'hidden field', 'SQFT_SRC': 'hidden field', 'NUM_STORY': 'hidden field', 'STORY_SRC': 'hidden field', 'UNITS_RES': 'hidden field', 'UNITS_SRC': 'hidden field', 'OCCUP_CAP': 'hidden field', 'OCCUP_SRC': 'hidden field', 'ADA_ACCESS': 'hidden field', 'YEAR_BUILT': 'hidden field', 'STRUC_TYPE': 'hidden field', 'STRUC_COND': 'hidden field', 'SOURCE': 'hidden field', 'SOURCE_REF': 'hidden field', 'AVG_HEIGHT': 'hidden field', 'MAX_HEIGHT': 'inline label - always visible', 'MIN_HEIGHT': 'hidden field', 'HEIGHT_SRC': 'hidden field', 'SURF_ELEV': 'hidden field', 'SURF_OFF': 'hidden field', 'SURF_ADJ': 'hidden field', 'SURF_SRC': 'hidden field', 'ROOF_ELEV': 'hidden field', 'ROOF_TYPE': 'hidden field', 'ORIENT': 'hidden field', 'VOLUME': 'hidden field', 'CREATED_BY': 'hidden field', 'CREATEDATE': 'hidden field', 'MOD_NAME': 'hidden field', 'MOD_DATE': 'hidden field', 'FIELD_DATE': 'hidden field', 'REVIEW': 'hidden field', 'NOTES': 'hidden field', 'SUBAREA': 'hidden field', 'WSUNIQUEID': 'hidden field', 'BPS_BLDGID': 'hidden field', 'LAT_CTR': 'hidden field', 'LONG_CTR': 'hidden field', 'PROPKEY': 'hidden field', 'EDIT_STAT': 'hidden field', 'DATA_SOURC': 'hidden field', 'Shape_Leng': 'hidden field', 'RETIRED_BY': 'hidden field', 'RETIRED_DA': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_Streets_3.set('fieldLabels', {'OBJECTID': 'hidden field', 'OBJECTID_1': 'hidden field', 'LENGTH': 'hidden field', 'LOCALID': 'hidden field', 'ZERO': 'hidden field', 'PREFIX': 'hidden field', 'STREETNAME': 'hidden field', 'FTYPE': 'hidden field', 'DIRECTION': 'hidden field', 'LEFTADD1': 'hidden field', 'LEFTADD2': 'hidden field', 'RGTADD1': 'hidden field', 'RGTADD2': 'hidden field', 'LEFTZIP': 'hidden field', 'RIGHTZIP': 'hidden field', 'TYPE': 'hidden field', 'LCOUNTY': 'hidden field', 'RCOUNTY': 'hidden field', 'LCITY': 'hidden field', 'RCITY': 'hidden field', 'SUFFIX': 'hidden field', 'FULL_NAME': 'hidden field', 'SIDE': 'hidden field', 'SOURCE': 'hidden field', 'CFCC': 'hidden field', 'SUBAREA': 'hidden field', 'STRUC_TYPE': 'hidden field', 'LEFT_JUR': 'hidden field', 'RIGHT_JUR': 'hidden field', 'PRI_NM_ID': 'hidden field', 'LFT_NM_ID': 'hidden field', 'RGT_NM_ID': 'hidden field', 'BTM_SEG_ID': 'hidden field', 'PDX_F_NODE': 'hidden field', 'PDX_T_NODE': 'hidden field', 'UPD_DATE': 'hidden field', 'CREATE_DAT': 'hidden field', 'F_ZLEV': 'hidden field', 'T_ZLEV': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Length': 'hidden field', });
lyr_Shortcuts_FinalShortcut_Buffer_4.set('fieldLabels', {'OBJECTID': 'hidden field', 'Elevation': 'hidden field', 'Note': 'hidden field', 'Time': 'hidden field', 'BUFF_DIST': 'hidden field', 'ORIG_FID': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_Throughways_5.set('fieldLabels', {'OBJECTID': 'hidden field', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_Throughways_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});