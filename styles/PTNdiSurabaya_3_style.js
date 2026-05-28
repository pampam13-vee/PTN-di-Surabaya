var size = 0;
var placement = 'point';
function categories_PTNdiSurabaya_3(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case 'ITS Manyar':
                    return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [384, 384],
                  scale: 0.049479166666666664,
                  anchor: [192.0, 192.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/Logo ITS.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'ITS Sukolilo':
                    return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [384, 384],
                  scale: 0.049479166666666664,
                  anchor: [192.0, 192.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/Logo ITS_1.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'UIN Sunan Ampel':
                    return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [736, 736],
                  scale: 0.025815217391304348,
                  anchor: [368.0, 368.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/Hasil Penelusuran Gambar Google untuk https___uinsa_ac.id_wp-content_uploads_2022_01_Universitas-Islam-negeri-UIN-Sunan-Ampel-Logo-4.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'UNAIR A':
                    return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [686, 686],
                  scale: 0.027696793002915453,
                  anchor: [343.0, 343.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/Universitas Airlangga.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'UNAIR B':
                    return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [686, 686],
                  scale: 0.027696793002915453,
                  anchor: [343.0, 343.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/Universitas Airlangga_1.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'UNAIR C':
                    return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [686, 686],
                  scale: 0.027696793002915453,
                  anchor: [343.0, 343.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/Universitas Airlangga_2.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'UNESA Ketintang':
                    return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [736, 736],
                  scale: 0.025815217391304348,
                  anchor: [368.0, 368.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/Logo Unesa.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'UNESA Lidah Wetan':
                    return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [736, 736],
                  scale: 0.025815217391304348,
                  anchor: [368.0, 368.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/Logo Unesa_1.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'UPNV Jatim':
                    return [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [735, 720],
                  scale: 0.02585034013605442,
                  anchor: [367.5, 360.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/yupien.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_PTNdiSurabaya_3 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("Kampus");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_PTNdiSurabaya_3(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
