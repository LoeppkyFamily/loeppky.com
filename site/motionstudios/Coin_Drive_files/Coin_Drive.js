// Created by iWeb 2.0.3 local-build-20080722

function writeMovie1()
{detectBrowser();if(windowsInternetExplorer)
{document.write('<object id="id3" classid="clsid:02BF25D5-8C17-4B23-BC80-D3488ABDDC6B" codebase="http://www.apple.com/qtactivex/qtplugin.cab" width="480" height="376" style="height: 376px; left: 39px; position: absolute; top: 78px; width: 480px; z-index: 1; "><param name="src" value="Media/coinDive%20Online.mov" /><param name="controller" value="true" /><param name="autoplay" value="false" /><param name="scale" value="tofit" /><param name="volume" value="100" /><param name="loop" value="false" /></object>');}
else if(isiPhone)
{document.write('<object id="id3" type="video/quicktime" width="480" height="376" style="height: 376px; left: 39px; position: absolute; top: 78px; width: 480px; z-index: 1; "><param name="src" value="Coin_Drive_files/coinDive%20Online.jpg"/><param name="target" value="myself"/><param name="href" value="../Media/coinDive%20Online.mov"/><param name="controller" value="true"/><param name="scale" value="tofit"/></object>');}
else
{document.write('<object id="id3" type="video/quicktime" width="480" height="376" data="Media/coinDive%20Online.mov" style="height: 376px; left: 39px; position: absolute; top: 78px; width: 480px; z-index: 1; "><param name="src" value="Media/coinDive%20Online.mov"/><param name="controller" value="true"/><param name="autoplay" value="false"/><param name="scale" value="tofit"/><param name="volume" value="100"/><param name="loop" value="false"/></object>');}}
setTransparentGifURL('Media/transparent.gif');function hostedOnDM()
{return false;}
function onPageLoad()
{loadMozillaCSS('Coin_Drive_files/Coin_DriveMoz.css')
adjustLineHeightIfTooBig('id1');adjustFontSizeIfTooBig('id1');adjustLineHeightIfTooBig('id2');adjustFontSizeIfTooBig('id2');adjustLineHeightIfTooBig('id4');adjustFontSizeIfTooBig('id4');Widget.onload();fixupAllIEPNGBGs();fixAllIEPNGs('Media/transparent.gif');fixupIECSS3Opacity('id5');performPostEffectsFixups()}
function onPageUnload()
{Widget.onunload();}
