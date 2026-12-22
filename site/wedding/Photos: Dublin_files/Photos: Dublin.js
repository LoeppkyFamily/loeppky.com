slideShowURL = 'SlideShow_assets/SlideShow.html';       // parameter from openSlideShowWindow.js
slideShowNS4URL = 'SlideShow_assets/SlideShowNS4.html'; // parameter from openSlideShowWindow.js

slides = new Array();
slides[0] = new Slide('../Photos: Dublin_files/DSCN3199.jpg', '600', '800', 'River Liffey');
slides[1] = new Slide('../Photos: Dublin_files/DSCN3200.jpg', '800', '600', 'Heineken eH?');
slides[2] = new Slide('../Photos: Dublin_files/DSCN3201.jpg', '600', '800', 'Jetlegged but smiling!');
slides[3] = new Slide('../Photos: Dublin_files/DSCN3203.jpg', '800', '600', 'Achtung Baby spotted in Dublin!');
slides[4] = new Slide('../Photos: Dublin_files/DSCN3205.jpg', '800', '600', 'You can’t see it but a U2 muriel is in the background.');
slides[5] = new Slide('../Photos: Dublin_files/DSCN3209.jpg', '800', '600', 'Irish breakfast for you matey.');
slides[6] = new Slide('../Photos: Dublin_files/DSCN3210.jpg', '800', '600', 'Smokin’ sausage!');
slides[7] = new Slide('../Photos: Dublin_files/DSCN3212.jpg', '800', '600', 'Bell Tower at Trinity College');
slides[8] = new Slide('../Photos: Dublin_files/DSCN3215.jpg', '600', '800', 'World inside world sculpture rocks Kara’s world!');
slides[9] = new Slide('../Photos: Dublin_files/DSCN3216.jpg', '800', '600', 'Book of Kells Exhibit (Weren’t supposed to take this photograph)');
slides[10] = new Slide('../Photos: Dublin_files/DSCN3217.jpg', '800', '600', 'Mac lovers in Dublin! Homage to the Apple.');
slides[11] = new Slide('../Photos: Dublin_files/DSCN3221.jpg', '600', '800', 'Outside of House #29 (18th Century Georgian House)');
slides[12] = new Slide('../Photos: Dublin_files/DSCN3225.jpg', '600', '800', 'Ceiling at the National Museum.');
slides[13] = new Slide('../Photos: Dublin_files/DSCN3227.jpg', '600', '800', 'Us outside Bono & The Edge’s hotel.');
slides[14] = new Slide('../Photos: Dublin_files/DSCN3229.jpg', '600', '800', 'Live Irish Pub music.');
slides[15] = new Slide('../Photos: Dublin_files/DSCN3236.jpg', '600', '800', 'Getting ready for day 2 in our non honeymoonesque room.');
slides[16] = new Slide('../Photos: Dublin_files/DSCN3237.jpg', '800', '600', 'Check out the size of the bathroom suite. ');
slides[17] = new Slide('../Photos: Dublin_files/DSCN3241.jpg', '600', '800', 'Dublin Castle');
slides[18] = new Slide('../Photos: Dublin_files/DSCN3243.jpg', '600', '800', 'Possessed baby that looks like a goblin.');
slides[19] = new Slide('../Photos: Dublin_files/DSCN3246.jpg', '600', '800', 'A closer look.');
slides[20] = new Slide('../Photos: Dublin_files/DSCN3247.jpg', '800', '600', 'Hands unite!');
slides[21] = new Slide('../Photos: Dublin_files/DSCN3248.jpg', '600', '800', 'Peek-a-boo!');
slides[22] = new Slide('../Photos: Dublin_files/DSCN3251.jpg', '800', '600', 'Look for Lep in the booger');
slides[23] = new Slide('../Photos: Dublin_files/DSCN3253.jpg', '800', '600', 'Serious scout tower dude!');
slides[24] = new Slide('../Photos: Dublin_files/DSCN3257.jpg', '800', '600', 'Dublin’s retired Elizabethan prison, Kilmainham Gaol');
slides[25] = new Slide('../Photos: Dublin_files/DSCN3258.jpg', '800', '600', 'Help, I’m stuck in a jail cell!');
slides[26] = new Slide('../Photos: Dublin_files/DSCN3260.jpg', '600', '800', 'A fight has broken out amongst the prisoners.');
slides[27] = new Slide('../Photos: Dublin_files/DSCN3265.jpg', '600', '800', 'The view from the top of the Guinness Factory.');
slides[28] = new Slide('../Photos: Dublin_files/DSCN3272.jpg', '600', '800', 'Ready for our next stop!');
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
    fixupIEPNG("id1", "Photos: Dublin_files/transparent.gif");
    fixupAllIEPNGBGs();
    fixupIEPNG("id2", "Photos: Dublin_files/transparent.gif");
    fixupIEPNG("id3", "Photos: Dublin_files/transparent.gif");
    return true;
}

