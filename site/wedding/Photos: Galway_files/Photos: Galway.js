slideShowURL = 'SlideShow_assets/SlideShow.html';       // parameter from openSlideShowWindow.js
slideShowNS4URL = 'SlideShow_assets/SlideShowNS4.html'; // parameter from openSlideShowWindow.js

slides = new Array();
slides[0] = new Slide('../Photos: Galway_files/DSCN3439.jpg', '600', '800', 'Just outside Galway on the nice beaches of Salthill.');
slides[1] = new Slide('../Photos: Galway_files/DSCN3441.jpg', '600', '800', 'Don’t get washed away Kare!');
slides[2] = new Slide('../Photos: Galway_files/DSCN3440.jpg', '600', '800', 'The sun is peaking out behind the rain clouds.');
slides[3] = new Slide('../Photos: Galway_files/DSCN3442.jpg', '800', '600', 'On the boardwalk');
slides[4] = new Slide('../Photos: Galway_files/DSCN3446.jpg', '800', '600', 'Kara outside the Danguarie Castle, a four-story tower house built in 1520.');
slides[5] = new Slide('../Photos: Galway_files/DSCN3448.jpg', '800', '600', 'They do great medieval banquets here at night.');
slides[6] = new Slide('../Photos: Galway_files/DSCN3451.jpg', '600', '800', 'Kara outside the castle walls.');
slides[7] = new Slide('../Photos: Galway_files/DSCN3452.jpg', '600', '800', 'Spying inside as if were were invading.');
slides[8] = new Slide('../Photos: Galway_files/DSCN3455.jpg', '800', '600', 'Smiegal is spotted outside the castle walls.');
slides[9] = new Slide('../Photos: Galway_files/DSCN3458.jpg', '600', '800', 'Lep and Kare bypass the Aillwee caves for a scenic lunch.');
slides[10] = new Slide('../Photos: Galway_files/DSCN3459.jpg', '600', '800', 'The food was good and so was the company.');
slides[11] = new Slide('../Photos: Galway_files/DSCN3461.jpg', '600', '800', 'Some rocky country side of the Burren, which appropriately means the “rocky place”.');
slides[12] = new Slide('../Photos: Galway_files/DSCN3463.jpg', '600', '800', 'Beautiful purple wild flowers amongst all the rocks.');
slides[13] = new Slide('../Photos: Galway_files/DSCN3464.jpg', '600', '800', 'And more flowers with beautiful color.');
slides[14] = new Slide('../Photos: Galway_files/DSCN3467.jpg', '600', '800', 'The Poulnabrone Dolmen a burial tomb used over 4,000 years ago.');
slides[15] = new Slide('../Photos: Galway_files/DSCN3468.jpg', '600', '800', 'Could you imagine getting that heavy stone on top?');
slides[16] = new Slide('../Photos: Galway_files/DSCN3469.jpg', '600', '800', 'Or how about transporting it over the rocky landscape.');
slides[17] = new Slide('../Photos: Galway_files/DSCN3470.jpg', '600', '800', 'Kara’s digging it.');
slides[18] = new Slide('../Photos: Galway_files/DSCN3472.jpg', '800', '600', 'Now to the Cliffs of Moher.');
slides[19] = new Slide('../Photos: Galway_files/DSCN3473.jpg', '600', '800', 'For 5 miles these cliffs soar 650 feet above the Atlantic.\n');
slides[20] = new Slide('../Photos: Galway_files/DSCN3474.jpg', '600', '800', 'Good times!');
slides[21] = new Slide('../Photos: Galway_files/DSCN3476.jpg', '600', '800', 'Kara looks home towards America!');
slides[22] = new Slide('../Photos: Galway_files/DSCN3475.jpg', '800', '600', 'Gulls claim these rocky walls!');
slides[23] = new Slide('../Photos: Galway_files/DSCN3478.jpg', '600', '800', 'If only the pictures could do it justice.');
slides[24] = new Slide('../Photos: Galway_files/DSCN3482.jpg', '600', '800', 'Lep lies out to the edge.  That’s 600 feet straight down.');
slides[25] = new Slide('../Photos: Galway_files/DSCN3486.jpg', '800', '600', 'Peeking over the edge is a real thrill, especially with huge gusts of wind soaring upwards!');
slides[26] = new Slide('../Photos: Galway_files/DSCN3484.jpg', '800', '600', 'Another look at the cliffs.');
slides[27] = new Slide('../Photos: Galway_files/DSCN3487.jpg', '800', '600', 'Combined with the sky, absolutely amazing!  This was a special place to marvel at what God has made.');
slides[28] = new Slide('../Photos: Galway_files/DSCN3488.jpg', '600', '800', 'The Aran Islands.');
slides[29] = new Slide('../Photos: Galway_files/DSCN3490.jpg', '800', '600', 'Some different cliffs (only 90 feet up) among the Burren.');
slides[30] = new Slide('../Photos: Galway_files/DSCN3493.jpg', '800', '600', 'Another peek over the edge by Lep.');
slides[31] = new Slide('../Photos: Galway_files/DSCN3489.jpg', '600', '800', 'Here’s the view.');
slides[32] = new Slide('../Photos: Galway_files/DSCN3492.jpg', '800', '600', 'Lep’s always up for the pose.');
slides[33] = new Slide('../Photos: Galway_files/DSCN3495.jpg', '600', '800', 'Beautiful colors.');
slides[34] = new Slide('../Photos: Galway_files/DSCN3496.jpg', '600', '800', 'Awesome!');
slides[35] = new Slide('../Photos: Galway_files/DSCN3499.jpg', '800', '600', 'And this photo is to prove we spent time in Galway (although not very much!).');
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
    fixupIEPNG("id1", "Photos: Galway_files/transparent.gif");
    fixupAllIEPNGBGs();
    fixupIEPNG("id2", "Photos: Galway_files/transparent.gif");
    fixupIEPNG("id3", "Photos: Galway_files/transparent.gif");
    return true;
}

