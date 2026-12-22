// Created by iWeb 2.0.2 local-build-20080121

function writeMovie1()
{detectBrowser();if(windowsInternetExplorer)
{document.write('<object id="id5" classid="clsid:02BF25D5-8C17-4B23-BC80-D3488ABDDC6B" codebase="http://www.apple.com/qtactivex/qtplugin.cab" width="480" height="336" style="height: 336px; left: 110px; position: absolute; top: 189px; width: 480px; z-index: 1; "><param name="src" value="Media/Dixiecups%20the%20real%202.m4v" /><param name="controller" value="true" /><param name="autoplay" value="true" /><param name="scale" value="tofit" /><param name="volume" value="100" /><param name="loop" value="false" /></object>');}
else if(isiPhone)
{document.write('<object id="id5" type="video/quicktime" width="480" height="336" style="height: 336px; left: 110px; position: absolute; top: 189px; width: 480px; z-index: 1; "><param name="src" value="Dixie_Cups_2_files/Dixiecups%20the%20real%202.jpg"/><param name="target" value="myself"/><param name="href" value="../Media/Dixiecups%20the%20real%202.m4v"/><param name="controller" value="true"/><param name="scale" value="tofit"/></object>');}
else
{document.write('<object id="id5" type="video/quicktime" width="480" height="336" data="Media/Dixiecups%20the%20real%202.m4v" style="height: 336px; left: 110px; position: absolute; top: 189px; width: 480px; z-index: 1; "><param name="src" value="Media/Dixiecups%20the%20real%202.m4v"/><param name="controller" value="true"/><param name="autoplay" value="true"/><param name="scale" value="tofit"/><param name="volume" value="100"/><param name="loop" value="false"/></object>');}}
setTransparentGifURL('Media/transparent.gif');function hostedOnDM()
{return false;}
function onPageLoad()
{loadMozillaCSS('Dixie_Cups_2_files/Dixie_Cups_2Moz.css')
adjustLineHeightIfTooBig('id1');adjustFontSizeIfTooBig('id1');adjustLineHeightIfTooBig('id2');adjustFontSizeIfTooBig('id2');adjustLineHeightIfTooBig('id3');adjustFontSizeIfTooBig('id3');adjustLineHeightIfTooBig('id4');adjustFontSizeIfTooBig('id4');Widget.onload();fixupAllIEPNGBGs();fixAllIEPNGs('Media/transparent.gif');fixupIECSS3Opacity('id6');performPostEffectsFixups()}
function onPageUnload()
{Widget.onunload();}
