// Created by iWeb 2.0.2 local-build-20080121

function writeMovie1()
{detectBrowser();if(windowsInternetExplorer)
{document.write('<object id="id4" classid="clsid:02BF25D5-8C17-4B23-BC80-D3488ABDDC6B" codebase="http://www.apple.com/qtactivex/qtplugin.cab" width="420" height="296" style="height: 296px; left: 35px; position: absolute; top: 72px; width: 420px; z-index: 1; "><param name="src" value="../../../../Media/Sequence%201-2.m4v" /><param name="controller" value="true" /><param name="autoplay" value="false" /><param name="scale" value="tofit" /><param name="volume" value="100" /><param name="loop" value="false" /></object>');}
else if(isiPhone)
{document.write('<object id="id4" type="video/quicktime" width="420" height="296" style="height: 296px; left: 35px; position: absolute; top: 72px; width: 420px; z-index: 1; "><param name="src" value="3_Manikin_Man_I_files/Sequence%201-2.jpg"/><param name="target" value="myself"/><param name="href" value="../../../../../Media/Sequence%201-2.m4v"/><param name="controller" value="true"/><param name="scale" value="tofit"/></object>');}
else
{document.write('<object id="id4" type="video/quicktime" width="420" height="296" data="../../../../Media/Sequence%201-2.m4v" style="height: 296px; left: 35px; position: absolute; top: 72px; width: 420px; z-index: 1; "><param name="src" value="../../../../Media/Sequence%201-2.m4v"/><param name="controller" value="true"/><param name="autoplay" value="false"/><param name="scale" value="tofit"/><param name="volume" value="100"/><param name="loop" value="false"/></object>');}}
setTransparentGifURL('../../../../Media/transparent.gif');function hostedOnDM()
{return false;}
function onPageLoad()
{dynamicallyPopulate();loadMozillaCSS('3_Manikin_Man_I_files/3_Manikin_Man_IMoz.css')
adjustLineHeightIfTooBig('id1');adjustFontSizeIfTooBig('id1');adjustLineHeightIfTooBig('id2');adjustFontSizeIfTooBig('id2');adjustLineHeightIfTooBig('id3');adjustFontSizeIfTooBig('id3');adjustLineHeightIfTooBig('id6');adjustFontSizeIfTooBig('id6');adjustLineHeightIfTooBig('id7');adjustFontSizeIfTooBig('id7');Widget.onload();fixupAllIEPNGBGs();fixAllIEPNGs('../../../../Media/transparent.gif');fixupIECSS3Opacity('id5');performPostEffectsFixups()}
function onPageUnload()
{Widget.onunload();}
