slideShowURL = 'SlideShow_assets/SlideShow.html';       // parameter from openSlideShowWindow.js
slideShowNS4URL = 'SlideShow_assets/SlideShowNS4.html'; // parameter from openSlideShowWindow.js

slides = new Array();
slides[0] = new Slide('../Photos: Belfast_files/DSCN3518.jpg', '800', '600', 'Lep reading on the train ride to Belfast.');
slides[1] = new Slide('../Photos: Belfast_files/DSCN3519.jpg', '600', '800', 'On top of the city tour bus.');
slides[2] = new Slide('../Photos: Belfast_files/DSCN3523.jpg', '600', '800', 'The cranes that helped build theTitanic.');
slides[3] = new Slide('../Photos: Belfast_files/DSCN3525.jpg', '800', '600', 'City’s Ring of Peace.');
slides[4] = new Slide('../Photos: Belfast_files/DSCN3527.jpg', '800', '600', 'The leaning tower of Belfast.');
slides[5] = new Slide('../Photos: Belfast_files/DSCN3528.jpg', '800', '600', 'A Protestant Church along the way.');
slides[6] = new Slide('../Photos: Belfast_files/DSCN3538.jpg', '600', '800', 'The ceiling in the City Hall.');
slides[7] = new Slide('../Photos: Belfast_files/DSCN3539.jpg', '800', '600', 'Kara heart stained glass.');
slides[8] = new Slide('../Photos: Belfast_files/DSCN3542.jpg', '800', '600', 'Who’s that hottie? Big Lep Himself.');
slides[9] = new Slide('../Photos: Belfast_files/DSCN3545.jpg', '600', '800', 'Awww...');
slides[10] = new Slide('../Photos: Belfast_files/DSCN3550.jpg', '600', '800', 'Lep’s ruling. 1st Command: Mooning is AOK in public.');
slides[11] = new Slide('../Photos: Belfast_files/DSCN3552.jpg', '800', '600', 'Kara’s ruling. 1st Command: Veto Lep’s 1st command.');
slides[12] = new Slide('../Photos: Belfast_files/DSCN3556.jpg', '600', '800', 'Big Lep and the War plaques.');
slides[13] = new Slide('../Photos: Belfast_files/DSCN3558.jpg', '800', '600', 'In front of City Hall.');
slides[14] = new Slide('../Photos: Belfast_files/DSCN3561.jpg', '800', '600', 'Give homage to Queen VIC-toria.');
slides[15] = new Slide('../Photos: Belfast_files/DSCN3566.jpg', '600', '800', 'Bad weather doesn’t stop Kara & Lep.');
slides[16] = new Slide('../Photos: Belfast_files/DSCN3568.jpg', '800', '600', 'World’s Largest Celtic Cross.');
slides[17] = new Slide('../Photos: Belfast_files/DSCN3573.jpg', '600', '800', 'Check out the British flags. Looks like we’re in the Protestant neighborhood.');
slides[18] = new Slide('../Photos: Belfast_files/DSCN3574.jpg', '800', '600', 'Murals in the Protestant/Unionist neighborhood...');
slides[19] = new Slide('../Photos: Belfast_files/DSCN3575.jpg', '800', '600', '');
slides[20] = new Slide('../Photos: Belfast_files/DSCN3576.jpg', '600', '800', '');
slides[21] = new Slide('../Photos: Belfast_files/DSCN3578.jpg', '600', '800', '');
slides[22] = new Slide('../Photos: Belfast_files/DSCN3580.jpg', '600', '800', '');
slides[23] = new Slide('../Photos: Belfast_files/DSCN3582.jpg', '600', '800', '');
slides[24] = new Slide('../Photos: Belfast_files/DSCN3584.jpg', '600', '800', 'Catholic/Nationalist have their fair share of murals too...');
slides[25] = new Slide('../Photos: Belfast_files/DSCN3585.jpg', '600', '800', '');
slides[26] = new Slide('../Photos: Belfast_files/DSCN3586.jpg', '600', '800', '');
slides[27] = new Slide('../Photos: Belfast_files/DSCN3587.jpg', '600', '800', '');
slides[28] = new Slide('../Photos: Belfast_files/DSCN3588.jpg', '600', '800', '');
slides[29] = new Slide('../Photos: Belfast_files/DSCN3589.jpg', '600', '800', 'Because Ireland doesn’t have enough troubles of its own, it speaks out about the Palestinian crisis as well.');
slides[30] = new Slide('../Photos: Belfast_files/DSCN3593.jpg', '800', '600', 'Queen’s University');
slides[31] = new Slide('../Photos: Belfast_files/DSCN3594.jpg', '600', '800', 'Lep found a piece of the Motherland.');
slides[32] = new Slide('../Photos: Belfast_files/DSCN3598.jpg', '800', '600', 'Lep’s lucky that bear is stuffed.');
slides[33] = new Slide('../Photos: Belfast_files/DSCN3600.jpg', '600', '800', 'Lep’s floral collection at the Botanic Gardens');
slides[34] = new Slide('../Photos: Belfast_files/DSCN3602.jpg', '600', '800', 'Betcha didn’t know he’s this much of a botanist.');
slides[35] = new Slide('../Photos: Belfast_files/DSCN3604.jpg', '600', '800', '');
slides[36] = new Slide('../Photos: Belfast_files/DSCN3605.jpg', '800', '600', 'Twirling in the rain.');
slides[37] = new Slide('../Photos: Belfast_files/DSCN3606.jpg', '600', '800', 'Luscious piece of lawn yearning for a frisbee.');
slides[38] = new Slide('../Photos: Belfast_files/DSCN3607.jpg', '600', '800', 'More of Lep’s flowers.');
slides[39] = new Slide('../Photos: Belfast_files/DSCN3610.jpg', '800', '600', 'Lep in the Botanic Garden Greenhouse');
slides[40] = new Slide('../Photos: Belfast_files/DSCN3611.jpg', '600', '800', 'Purple rising.');
slides[41] = new Slide('../Photos: Belfast_files/DSCN3614.jpg', '600', '800', 'Hungry Lep.');
slides[42] = new Slide('../Photos: Belfast_files/DSCN3615.jpg', '800', '600', 'Booger Lep.');
slides[43] = new Slide('../Photos: Belfast_files/DSCN3619.jpg', '600', '800', 'How quaint. ');
slides[44] = new Slide('../Photos: Belfast_files/DSCN3620.jpg', '600', '800', 'By the rose garden.');
slides[45] = new Slide('../Photos: Belfast_files/DSCN3622.jpg', '800', '600', 'Lep in front of the world’s most bombed hotel.');
isPureISOLatin1 = true;
contentEncodingConstant = 4;
feedbackURL = "TODO";
showFeedbackButton = false;
feedbackEnabled = true;

function NBmouseover(index)
{
    var normal = document.getElementById("navbar_"+index+"_normal");
    var rollover = document.getElementById("navbar_"+index+"_rollover");
    if (normal && rollover)
    {
        normal.style.visibility = "hidden";
        rollover.style.visibility = "visible";
    }
    return true;
}

function NBmouseout(index)
{
    var normal = document.getElementById("navbar_"+index+"_normal");
    var rollover = document.getElementById("navbar_"+index+"_rollover");
    if (normal && rollover)
    {
        normal.style.visibility = "visible";
        rollover.style.visibility = "hidden";
    }
    return true;
}

var smallTransparentGif = "";
function fixupIEPNG(strImageID, transparentGif) 
{
    smallTransparentGif = transparentGif;
    if (windowsInternetExplorer && (browserVersion < 7))
    {
        var img = document.getElementById(strImageID);
        if (img)
        {
            var src = img.src;
            img.style.filter = "progid:DXImageTransform.Microsoft.AlphaImageLoader(src='" + src + "', sizingMethod='scale')";
            img.src = transparentGif;
            img.attachEvent("onpropertychange", imgPropertyChanged);
        }
    }
}

var windowsInternetExplorer = false;
var browserVersion = 0;
function detectBrowser()
{
    windowsInternetExplorer = false;
    var appVersion = navigator.appVersion;
    if ((appVersion.indexOf("MSIE") != -1) &&
        (appVersion.indexOf("Macintosh") == -1))
    {
        var temp = appVersion.split("MSIE");
        browserVersion = parseFloat(temp[1]);
        windowsInternetExplorer = true;
    }
}

var inImgPropertyChanged = false;
function imgPropertyChanged()
{
    if ((window.event.propertyName == "src") && (! inImgPropertyChanged))
    {
        inImgPropertyChanged = true;
        var el = window.event.srcElement;
        if (el.src != smallTransparentGif)
        {
            el.filters.item(0).src = el.src;
            el.src = smallTransparentGif;
        }
        inImgPropertyChanged = false;
    }
}

function fixupIEPNGBG(oBlock) 
{
    if (oBlock)
    {
        var currentBGImage = oBlock.currentStyle.backgroundImage;
        var currentBGRepeat = oBlock.currentStyle.backgroundRepeat;
        var urlStart = currentBGImage.indexOf('url(');
        var urlEnd = currentBGImage.indexOf(')', urlStart);
        var imageURL = currentBGImage.substring(urlStart + 4, urlEnd);

        if (imageURL.charAt(0) == '"')
        {
            imageURL = imageURL.substring(1);
        }
        
        if (imageURL.charAt(imageURL.length - 1) == '"')
        {
            imageURL = imageURL.substring(0, imageURL.length - 1);
        }

        var overrideRepeat = false;

        var filterStyle =
            "progid:DXImageTransform.Microsoft.AlphaImageLoader(src='" +
            imageURL +
            "', sizingMethod='crop');";

        if (RegExp("/C[0-9A-F]{8}.png$").exec(imageURL) != null)
        {
            filterStyle =
                "progid:DXImageTransform.Microsoft.AlphaImageLoader(src='" +
                imageURL +
                "', sizingMethod='scale');";

            overrideRepeat = true;
        }

        var backgroundImage = new Image();
        backgroundImage.src = imageURL;
        var tileWidth = backgroundImage.width;
        var tileHeight = backgroundImage.height; 
        
        var blockWidth = 0;
        var blockHeight = 0;
        if (oBlock.style.width)
        {
            blockWidth = parseInt(oBlock.style.width);
        }
        else
        {
            blockWidth = oBlock.offsetWidth;
        }
        if (oBlock.style.height)
        {
            blockHeight = parseInt(oBlock.style.height);
        }
        else
        {
            blockHeight = oBlock.offsetHeight;
        }

        if ((blockWidth == 0) || (blockHeight == 0))
        {
            return;
        }
        
        var wholeRows = 1;
        var wholeCols = 1;
        var extraHeight = 0;
        var extraWidth = 0;
        
        if ((currentBGRepeat.indexOf("no-repeat") != -1) ||
              ((tileWidth == 0) && (tileHeight == 0)) ||
              overrideRepeat)
        {
            tileWidth = blockWidth;
            tileHeight = blockHeight;

        }
        else if ((currentBGRepeat.indexOf("repeat-x") != -1) ||
              (tileHeight == 0))
        {
            wholeCols = Math.floor(blockWidth / tileWidth);
            extraWidth = blockWidth - (tileWidth * wholeCols);
            tileHeight = blockHeight;

        }
        else if (currentBGRepeat.indexOf("repeat-y") != -1)
        {
            wholeRows = Math.floor(blockHeight / tileHeight);
            extraHeight = blockHeight - (tileHeight * wholeRows);
            tileWidth = blockWidth;

        }
        else
        {
            wholeCols = Math.floor(blockWidth / tileWidth);
            wholeRows = Math.floor(blockHeight / tileHeight);
            extraWidth = blockWidth - (tileWidth * wholeCols);
            extraHeight = blockHeight - (tileHeight * wholeRows);
        }
        
        var wrappedContent = document.createElement("div");
        wrappedContent.style.position = "relative";
        wrappedContent.style.zIndex = "1";
        wrappedContent.style.left = "0px";
        wrappedContent.style.top = "0px";
        if (!isNaN(parseInt(oBlock.style.width)))
        {
            wrappedContent.style.width = "" + blockWidth + "px";
        }
        if (!isNaN(parseInt(oBlock.style.height)))
        {
            wrappedContent.style.height = "" + blockHeight + "px";
        }
        var pngBGFixIsWrappedContentEmpty = true;
        while (oBlock.hasChildNodes())
        {
            if (oBlock.firstChild.nodeType == 3)
            {
                if (RegExp("^ *$").exec(oBlock.firstChild.data) == null)
                {
                    pngBGFixIsWrappedContentEmpty = false;
                }
            }
            else
            {
                pngBGFixIsWrappedContentEmpty = false;
            }
            wrappedContent.appendChild(oBlock.firstChild);
        }
        if (pngBGFixIsWrappedContentEmpty)
        {
            wrappedContent.style.lineHeight = "0px";
        }
        
        var newMarkup = "";
        for (var currentRow = 0; 
             currentRow < wholeRows; 
             currentRow++)
        {
            for (currentCol = 0; 
                 currentCol < wholeCols; 
                 currentCol++)
            {
                newMarkup += "<div style=" +
                        "\"position: absolute; line-height: 0px; " +
                        "width: " + tileWidth + "px; " +
                        "height: " + tileHeight + "px; " +
                        "left:" + currentCol *  tileWidth + "px; " +
                        "top:" + currentRow *  tileHeight + "px; " +
                        "filter:" + filterStyle + 
                        "\" > </div>";
            }
            
            if (extraWidth != 0)
            {
                newMarkup += "<div style=" +
                        "\"position: absolute; line-height: 0px; " +
                        "width: " + extraWidth + "px; " +
                        "height: " + tileHeight + "px; " +
                        "left:" + currentCol *  tileWidth + "px; " +
                        "top:" + currentRow *  tileHeight + "px; " +
                        "filter:" + filterStyle + 
                        "\" > </div>";
            }
        }
        
        if (extraHeight != 0)
        {
            for (currentCol = 0; 
                 currentCol < wholeCols; 
                 currentCol++)
            {
                newMarkup += "<div style=" +
                        "\"position: absolute; line-height: 0px; " +
                        "width: " + tileWidth + "px; " +
                        "height: " + extraHeight + "px; " +
                        "left:" + currentCol *  tileWidth + "px; " +
                        "top:" + currentRow *  tileHeight + "px; " +
                        "filter:" + filterStyle + 
                        "\" > </div>";
            }
            
            if (extraWidth != 0)
            {
                newMarkup += "<div style=" +
                        "\"position: absolute; line-height: 0px; " +
                        "width: " + extraWidth + "px; " +
                        "height: " + extraHeight + "px; " +
                        "left:" + currentCol *  tileWidth + "px; " +
                        "top:" + currentRow *  tileHeight + "px; " +
                        "filter:" + filterStyle + 
                        "\" > </div>";
            }
        }
        oBlock.innerHTML = newMarkup;

        oBlock.appendChild(wrappedContent);
        oBlock.style.background= "";
    }
}

function fixupAllIEPNGBGs()
{
    if (windowsInternetExplorer && (browserVersion < 7))
    {
        try
        {
            var oDivNodes = document.getElementsByTagName('DIV');
            for (var iIndex=0; iIndex<oDivNodes.length; iIndex++)
            {
                var oNode = oDivNodes.item(iIndex);
                if (oNode.currentStyle &&
                    oNode.currentStyle.backgroundImage &&
                    (oNode.currentStyle.backgroundImage.indexOf('url(') != -1) &&
                    (oNode.currentStyle.backgroundImage.indexOf('.png")') != -1))
                {
                    fixupIEPNGBG(oNode);
                }
            }
        }
        catch (e)
        {
        }
    }
}

function onPageLoad()
{
    detectBrowser();
    fixupIEPNG("id1", "Photos: Belfast_files/transparent.gif");
    fixupAllIEPNGBGs();
    fixupIEPNG("id2", "Photos: Belfast_files/transparent.gif");
    fixupIEPNG("id3", "Photos: Belfast_files/transparent.gif");
    return true;
}

