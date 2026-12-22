// Created by iWeb 2.0.3 local-build-20080722

function writeMovie1()
{detectBrowser();if(windowsInternetExplorer)
{document.write('<object id="id3" classid="clsid:02BF25D5-8C17-4B23-BC80-D3488ABDDC6B" codebase="http://www.apple.com/qtactivex/qtplugin.cab" width="320" height="256" style="height: 256px; left: 40px; position: absolute; top: 112px; width: 320px; z-index: 1; "><param name="src" value="Media/Dixie%20cups-desktop.m4v" /><param name="controller" value="true" /><param name="autoplay" value="false" /><param name="scale" value="tofit" /><param name="volume" value="100" /><param name="loop" value="false" /></object>');}
else if(isiPhone)
{document.write('<object id="id3" type="video/quicktime" width="320" height="256" style="height: 256px; left: 40px; position: absolute; top: 112px; width: 320px; z-index: 1; "><param name="src" value="Dixie_Cups_files/Dixie%20cups-desktop.jpg"/><param name="target" value="myself"/><param name="href" value="../Media/Dixie%20cups-desktop.m4v"/><param name="controller" value="true"/><param name="scale" value="tofit"/></object>');}
else
{document.write('<object id="id3" type="video/quicktime" width="320" height="256" data="Media/Dixie%20cups-desktop.m4v" style="height: 256px; left: 40px; position: absolute; top: 112px; width: 320px; z-index: 1; "><param name="src" value="Media/Dixie%20cups-desktop.m4v"/><param name="controller" value="true"/><param name="autoplay" value="false"/><param name="scale" value="tofit"/><param name="volume" value="100"/><param name="loop" value="false"/></object>');}}
setTransparentGifURL('Media/transparent.gif');function hostedOnDM()
{return false;}
function onPageLoad()
{loadMozillaCSS('Dixie_Cups_files/Dixie_CupsMoz.css')
adjustLineHeightIfTooBig('id1');adjustFontSizeIfTooBig('id1');adjustLineHeightIfTooBig('id2');adjustFontSizeIfTooBig('id2');adjustLineHeightIfTooBig('id4');adjustFontSizeIfTooBig('id4');Widget.onload();fixupAllIEPNGBGs();fixAllIEPNGs('Media/transparent.gif');fixupIECSS3Opacity('id5');performPostEffectsFixups()}
function onPageUnload()
{Widget.onunload();}
