
var entryUUIDsList = new Array("E20060703131054","E19691231161953","E20060305201230","E20060201130114","E20060109235222","E20051213125834","E20051213122956","E20051213123343","E20051030170705","E20051030161439","E20051030170132","E20051030160157","E20051030185231","E20051030154907","E1988683319","E47477371","E972768918","E1038242359","E1778940496","E1844437558","E51286737","E2048031894","E1196312922","E1367958020","E921094013","E1160970106","E1212115973","E311170239","E62432290","E1554107992","E1625242364","E655588028","E675144141","E551931608","E1691923444","E744661586","E1379551793","E386031580","E181326954","E34563668","E49216739","E693286693","E1117552763","E21096392","E218905295","E1075893337","E1774872717","E1974417609","E1628772012","E1702329757","E715545289","E1254088072","E972994115","E953319965","E623288731","E966776749","E1078231572","E1432305987","E876463611","E385083645","E568551729","E382172364","E723521087");

function getHaloscanJavascript() {
	var haloscanJavascript = '';
	document.write(haloscanJavascript);
}

function getCommentsCode(entryUUID) {
	var commentsCode = '';
	document.write(commentsCode);
}

function getAdsenseCode() {
	var adsenseCode = '';
	document.write(adsenseCode);
}

function getNextEntryLink(currentUUID) {   
	var i;
	var entryUUID;
	var categoryUUID;
	
    for(i = 0; i < entryUUIDsList.length -1; i++) {
        if(entryUUIDsList[i] == currentUUID) {
			entryUUID = entryUUIDsList[i+1];
			categoryUUID = getCategoryUUIDForEntry(entryUUID);
            document.write('<a href="../../' + categoryUUID + '/' + entryUUID + '/index.html"> Next </a>');
			return;
        }
    }
	
	document.write('');
}

function getPreviousEntryLink(currentUUID) {   
	var i;
	var entryUUID;
	var categoryUUID;
	
    for(i = 1; i < entryUUIDsList.length; i++) {
        if(entryUUIDsList[i] == currentUUID) {
			entryUUID = entryUUIDsList[i-1];
			categoryUUID = getCategoryUUIDForEntry(entryUUID);
            document.write('<a href="../../' + categoryUUID + '/' + entryUUID + '/index.html"> Previous </a>');
			return;
        }
    }
	
	document.write('');
}

function getCategoryUUIDForEntry(entryUUID) {
    var entryCategoryUUIDPairs = new Array("E20060703131054","C1757829362","E19691231161953","C948663682","E20060305201230","C948663682","E20060201130114","C948663682","E20060109235222","C1757829362","E20051213125834","C1757829362","E20051213122956","C1247697368","E20051213123343","C1247697368","E20051030170705","C1757829362","E20051030161439","C1757829362","E20051030170132","C948663682","E20051030160157","C1757829362","E20051030185231","C1433159266","E20051030154907","C1247697368","E1988683319","C1757829362","E47477371","C471277854","E972768918","C471277854","E1038242359","C471277854","E1778940496","C471277854","E1844437558","C471277854","E51286737","C471277854","E2048031894","C471277854","E1196312922","C471277854","E1367958020","C471277854","E921094013","C471277854","E1160970106","C471277854","E1212115973","C471277854","E311170239","C471277854","E62432290","C471277854","E1554107992","C471277854","E1625242364","C471277854","E655588028","C471277854","E675144141","C471277854","E551931608","C1757829362","E1691923444","C471277854","E744661586","C471277854","E1379551793","C471277854","E386031580","C1433159266","E181326954","C471277854","E34563668","C471277854","E49216739","C1433159266","E693286693","C1757829362","E1117552763","C471277854","E21096392","C1757829362","E218905295","C1433159266","E1075893337","C1757829362","E1774872717","C471277854","E1974417609","C471277854","E1628772012","C1433159266","E1702329757","C1433159266","E715545289","C471277854","E1254088072","C1757829362","E972994115","C1433159266","E953319965","C471277854","E623288731","C1757829362","E966776749","C1757829362","E1078231572","C1757829362","E1432305987","C1757829362","E876463611","C1757829362","E385083645","C1757829362","E568551729","C1433159266","E382172364","C1433159266","E723521087","C1757829362");
    
    for(var i = 0; i < entryCategoryUUIDPairs.length -1; i++) {
        if(entryCategoryUUIDPairs[i] == entryUUID) {
            return(entryCategoryUUIDPairs[i+1]);
        }
    }
}

function getBlogName() {
    var blogName = 'Lep\'s Blog';
    document.write(blogName);
}

function getCategoryName(categoryUUID) {
    var categoryPairs = new Array("C948663682","Serving","C1433159266","University of Washington","C1757829362","General","C471277854","Deputation","(null)","unfiled","C1247697368","U2");
    
    for(var i = 0; i < categoryPairs.length -1; i++) {
        if(categoryPairs[i] == categoryUUID) {
            document.write(categoryPairs[i+1]);
        }
    }
}

function getCalendarHead() {
    var calendarHead = 'July 2006';
    document.write(calendarHead);
}

function getBlogCalendarRows() {
    var calendarRows = '<tr><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">1</span></td></tr> <tr><td align="center"><span class="calendar">2</span></td><td align="center"><span class="calendar"><a href="2006/7/3/index.html">3</a></span></td><td align="center"><span class="calendar">4</span></td><td align="center"><span class="calendar">5</span></td><td align="center"><span class="calendar">6</span></td><td align="center"><span class="calendar">7</span></td><td align="center"><span class="calendar">8</span></td></tr> <tr><td align="center"><span class="calendar">9</span></td><td align="center"><span class="calendar">10</span></td><td align="center"><span class="calendar">11</span></td><td align="center"><span class="calendar">12</span></td><td align="center"><span class="calendar">13</span></td><td align="center"><span class="calendar">14</span></td><td align="center"><span class="calendar">15</span></td></tr> <tr><td align="center"><span class="calendar">16</span></td><td align="center"><span class="calendar">17</span></td><td align="center"><span class="calendar">18</span></td><td align="center"><span class="calendar">19</span></td><td align="center"><span class="calendar">20</span></td><td align="center"><span class="calendar">21</span></td><td align="center"><span class="calendar">22</span></td></tr> <tr><td align="center"><span class="calendar">23</span></td><td align="center"><span class="calendar">24</span></td><td align="center"><span class="calendar">25</span></td><td align="center"><span class="calendar">26</span></td><td align="center"><span class="calendar">27</span></td><td align="center"><span class="calendar">28</span></td><td align="center"><span class="calendar">29</span></td></tr> <tr><td align="center"><span class="calendar">30</span></td><td align="center"><span class="calendar">31</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td></tr>';
    document.write(calendarRows);
}

function getCategoryCalendarRows() {
    var calendarRows = '<tr><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">1</span></td></tr> <tr><td align="center"><span class="calendar">2</span></td><td align="center"><span class="calendar"><a href="../2006/7/3/index.html">3</a></span></td><td align="center"><span class="calendar">4</span></td><td align="center"><span class="calendar">5</span></td><td align="center"><span class="calendar">6</span></td><td align="center"><span class="calendar">7</span></td><td align="center"><span class="calendar">8</span></td></tr> <tr><td align="center"><span class="calendar">9</span></td><td align="center"><span class="calendar">10</span></td><td align="center"><span class="calendar">11</span></td><td align="center"><span class="calendar">12</span></td><td align="center"><span class="calendar">13</span></td><td align="center"><span class="calendar">14</span></td><td align="center"><span class="calendar">15</span></td></tr> <tr><td align="center"><span class="calendar">16</span></td><td align="center"><span class="calendar">17</span></td><td align="center"><span class="calendar">18</span></td><td align="center"><span class="calendar">19</span></td><td align="center"><span class="calendar">20</span></td><td align="center"><span class="calendar">21</span></td><td align="center"><span class="calendar">22</span></td></tr> <tr><td align="center"><span class="calendar">23</span></td><td align="center"><span class="calendar">24</span></td><td align="center"><span class="calendar">25</span></td><td align="center"><span class="calendar">26</span></td><td align="center"><span class="calendar">27</span></td><td align="center"><span class="calendar">28</span></td><td align="center"><span class="calendar">29</span></td></tr> <tr><td align="center"><span class="calendar">30</span></td><td align="center"><span class="calendar">31</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td></tr>';
    document.write(calendarRows);
}

function getEntryCalendarRows() {
    var calendarRows = '<tr><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">1</span></td></tr> <tr><td align="center"><span class="calendar">2</span></td><td align="center"><span class="calendar"><a href="../../2006/7/3/index.html">3</a></span></td><td align="center"><span class="calendar">4</span></td><td align="center"><span class="calendar">5</span></td><td align="center"><span class="calendar">6</span></td><td align="center"><span class="calendar">7</span></td><td align="center"><span class="calendar">8</span></td></tr> <tr><td align="center"><span class="calendar">9</span></td><td align="center"><span class="calendar">10</span></td><td align="center"><span class="calendar">11</span></td><td align="center"><span class="calendar">12</span></td><td align="center"><span class="calendar">13</span></td><td align="center"><span class="calendar">14</span></td><td align="center"><span class="calendar">15</span></td></tr> <tr><td align="center"><span class="calendar">16</span></td><td align="center"><span class="calendar">17</span></td><td align="center"><span class="calendar">18</span></td><td align="center"><span class="calendar">19</span></td><td align="center"><span class="calendar">20</span></td><td align="center"><span class="calendar">21</span></td><td align="center"><span class="calendar">22</span></td></tr> <tr><td align="center"><span class="calendar">23</span></td><td align="center"><span class="calendar">24</span></td><td align="center"><span class="calendar">25</span></td><td align="center"><span class="calendar">26</span></td><td align="center"><span class="calendar">27</span></td><td align="center"><span class="calendar">28</span></td><td align="center"><span class="calendar">29</span></td></tr> <tr><td align="center"><span class="calendar">30</span></td><td align="center"><span class="calendar">31</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td></tr>';
    document.write(calendarRows);
}

function getArchiveCalendarRows() {
    var calendarRows = '<tr><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">1</span></td></tr> <tr><td align="center"><span class="calendar">2</span></td><td align="center"><span class="calendar"><a href="2006/7/3/index.html">3</a></span></td><td align="center"><span class="calendar">4</span></td><td align="center"><span class="calendar">5</span></td><td align="center"><span class="calendar">6</span></td><td align="center"><span class="calendar">7</span></td><td align="center"><span class="calendar">8</span></td></tr> <tr><td align="center"><span class="calendar">9</span></td><td align="center"><span class="calendar">10</span></td><td align="center"><span class="calendar">11</span></td><td align="center"><span class="calendar">12</span></td><td align="center"><span class="calendar">13</span></td><td align="center"><span class="calendar">14</span></td><td align="center"><span class="calendar">15</span></td></tr> <tr><td align="center"><span class="calendar">16</span></td><td align="center"><span class="calendar">17</span></td><td align="center"><span class="calendar">18</span></td><td align="center"><span class="calendar">19</span></td><td align="center"><span class="calendar">20</span></td><td align="center"><span class="calendar">21</span></td><td align="center"><span class="calendar">22</span></td></tr> <tr><td align="center"><span class="calendar">23</span></td><td align="center"><span class="calendar">24</span></td><td align="center"><span class="calendar">25</span></td><td align="center"><span class="calendar">26</span></td><td align="center"><span class="calendar">27</span></td><td align="center"><span class="calendar">28</span></td><td align="center"><span class="calendar">29</span></td></tr> <tr><td align="center"><span class="calendar">30</span></td><td align="center"><span class="calendar">31</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td></tr>';
    document.write(calendarRows);
}

function getYearCalendarRows() {
    var calendarRows = '<tr><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">1</span></td></tr> <tr><td align="center"><span class="calendar">2</span></td><td align="center"><span class="calendar"><a href="7/3/index.html">3</a></span></td><td align="center"><span class="calendar">4</span></td><td align="center"><span class="calendar">5</span></td><td align="center"><span class="calendar">6</span></td><td align="center"><span class="calendar">7</span></td><td align="center"><span class="calendar">8</span></td></tr> <tr><td align="center"><span class="calendar">9</span></td><td align="center"><span class="calendar">10</span></td><td align="center"><span class="calendar">11</span></td><td align="center"><span class="calendar">12</span></td><td align="center"><span class="calendar">13</span></td><td align="center"><span class="calendar">14</span></td><td align="center"><span class="calendar">15</span></td></tr> <tr><td align="center"><span class="calendar">16</span></td><td align="center"><span class="calendar">17</span></td><td align="center"><span class="calendar">18</span></td><td align="center"><span class="calendar">19</span></td><td align="center"><span class="calendar">20</span></td><td align="center"><span class="calendar">21</span></td><td align="center"><span class="calendar">22</span></td></tr> <tr><td align="center"><span class="calendar">23</span></td><td align="center"><span class="calendar">24</span></td><td align="center"><span class="calendar">25</span></td><td align="center"><span class="calendar">26</span></td><td align="center"><span class="calendar">27</span></td><td align="center"><span class="calendar">28</span></td><td align="center"><span class="calendar">29</span></td></tr> <tr><td align="center"><span class="calendar">30</span></td><td align="center"><span class="calendar">31</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td></tr>';
    document.write(calendarRows);
}

function getDayCalendarRows() {
    var calendarRows = '<tr><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">1</span></td></tr> <tr><td align="center"><span class="calendar">2</span></td><td align="center"><span class="calendar"><a href="../../../2006/7/3/index.html">3</a></span></td><td align="center"><span class="calendar">4</span></td><td align="center"><span class="calendar">5</span></td><td align="center"><span class="calendar">6</span></td><td align="center"><span class="calendar">7</span></td><td align="center"><span class="calendar">8</span></td></tr> <tr><td align="center"><span class="calendar">9</span></td><td align="center"><span class="calendar">10</span></td><td align="center"><span class="calendar">11</span></td><td align="center"><span class="calendar">12</span></td><td align="center"><span class="calendar">13</span></td><td align="center"><span class="calendar">14</span></td><td align="center"><span class="calendar">15</span></td></tr> <tr><td align="center"><span class="calendar">16</span></td><td align="center"><span class="calendar">17</span></td><td align="center"><span class="calendar">18</span></td><td align="center"><span class="calendar">19</span></td><td align="center"><span class="calendar">20</span></td><td align="center"><span class="calendar">21</span></td><td align="center"><span class="calendar">22</span></td></tr> <tr><td align="center"><span class="calendar">23</span></td><td align="center"><span class="calendar">24</span></td><td align="center"><span class="calendar">25</span></td><td align="center"><span class="calendar">26</span></td><td align="center"><span class="calendar">27</span></td><td align="center"><span class="calendar">28</span></td><td align="center"><span class="calendar">29</span></td></tr> <tr><td align="center"><span class="calendar">30</span></td><td align="center"><span class="calendar">31</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td><td align="center"><span class="calendar">&nbsp;</span></td></tr>';
    document.write(calendarRows);
}

function getBlogEntriesCount() {
    var blogEntriesCount = '63';
    document.write(blogEntriesCount);
}

function getCategoryStatistics() {
    var categoryStatistics = 'Deputation: 28 <br />General: 19 <br />Serving: 4 <br />U2: 3 <br />University of Washington: 9 <br />';
    document.write(categoryStatistics);
}

function getCategoryEntriesCount(categoryUUID) {
    var categoryPairs = new Array("C948663682","4","C1433159266","9","C1757829362","19","C471277854","28","(null)","0","C1247697368","3");
    
    for(var i = 0; i < categoryPairs.length; i++) {
        if(categoryPairs[i] == categoryUUID) {
            document.write(categoryPairs[i+1]);
        }
    }
}

function getBlogCategories() {
    var categories = ' <a href="C471277854/index.html"> Deputation </a> <br />  <a href="C1757829362/index.html"> General </a> <br />  <a href="C948663682/index.html"> Serving </a> <br />  <a href="C1247697368/index.html"> U2 </a> <br />  <a href="C1433159266/index.html"> University of Washington </a> <br /> ';
    document.write(categories); 
}

function getBlogHorizontalCategories() {
    var horizontalCategories = ' <a href="C471277854/index.html"> Deputation </a> &nbsp; &nbsp;  <a href="C1757829362/index.html"> General </a> &nbsp; &nbsp;  <a href="C948663682/index.html"> Serving </a> &nbsp; &nbsp;  <a href="C1247697368/index.html"> U2 </a> &nbsp; &nbsp;  <a href="C1433159266/index.html"> University of Washington </a> &nbsp; &nbsp; ';
    document.write(horizontalCategories);
}

function getCategoryCategories() {
    var categories = ' <a href="../C471277854/index.html"> Deputation </a> <br />  <a href="../C1757829362/index.html"> General </a> <br />  <a href="../C948663682/index.html"> Serving </a> <br />  <a href="../C1247697368/index.html"> U2 </a> <br />  <a href="../C1433159266/index.html"> University of Washington </a> <br /> ';
    document.write(categories); 
}

function getCategoryHorizontalCategories() {
    var horizontalCategories = ' <a href="../C471277854/index.html"> Deputation </a> &nbsp; &nbsp;  <a href="../C1757829362/index.html"> General </a> &nbsp; &nbsp;  <a href="../C948663682/index.html"> Serving </a> &nbsp; &nbsp;  <a href="../C1247697368/index.html"> U2 </a> &nbsp; &nbsp;  <a href="../C1433159266/index.html"> University of Washington </a> &nbsp; &nbsp; ';
    document.write(horizontalCategories);
}

function getEntryCategories() {
    var categories = ' <a href="../../C471277854/index.html"> Deputation </a> <br />  <a href="../../C1757829362/index.html"> General </a> <br />  <a href="../../C948663682/index.html"> Serving </a> <br />  <a href="../../C1247697368/index.html"> U2 </a> <br />  <a href="../../C1433159266/index.html"> University of Washington </a> <br /> ';
    document.write(categories); 
}

function getEntryHorizontalCategories() {
    var horizontalCategories = ' <a href="../../C471277854/index.html"> Deputation </a> &nbsp; &nbsp;  <a href="../../C1757829362/index.html"> General </a> &nbsp; &nbsp;  <a href="../../C948663682/index.html"> Serving </a> &nbsp; &nbsp;  <a href="../../C1247697368/index.html"> U2 </a> &nbsp; &nbsp;  <a href="../../C1433159266/index.html"> University of Washington </a> &nbsp; &nbsp; ';
    document.write(horizontalCategories);
}

function getArchiveCategories() {
    var categories = '<a href="C471277854/index.html">Deputation</a> <br /><a href="C1757829362/index.html">General</a> <br /><a href="C948663682/index.html">Serving</a> <br /><a href="C1247697368/index.html">U2</a> <br /><a href="C1433159266/index.html">University of Washington</a> <br />';
    document.write(categories); 
}

function getArchiveHorizontalCategories() {
    var horizontalCategories = '<a href="C471277854/index.html">Deputation</a> &nbsp; &nbsp;<a href="C1757829362/index.html">General</a> &nbsp; &nbsp;<a href="C948663682/index.html">Serving</a> &nbsp; &nbsp;<a href="C1247697368/index.html">U2</a> &nbsp; &nbsp;<a href="C1433159266/index.html">University of Washington</a> &nbsp; &nbsp;';
    document.write(horizontalCategories);
}

function getYearCategories() {
    var categories = '<a href="../C471277854/index.html">Deputation</a> <br /><a href="../C1757829362/index.html">General</a> <br /><a href="../C948663682/index.html">Serving</a> <br /><a href="../C1247697368/index.html">U2</a> <br /><a href="../C1433159266/index.html">University of Washington</a> <br />';
    document.write(categories); 
}

function getYearHorizontalCategories() {
    var horizontalCategories = '<a href="../C471277854/index.html">Deputation</a> &nbsp; &nbsp;<a href="../C1757829362/index.html">General</a> &nbsp; &nbsp;<a href="../C948663682/index.html">Serving</a> &nbsp; &nbsp;<a href="../C1247697368/index.html">U2</a> &nbsp; &nbsp;<a href="../C1433159266/index.html">University of Washington</a> &nbsp; &nbsp;';
    document.write(horizontalCategories);
}

function getDayCategories() {
    var categories = '<a href="../../../C471277854/index.html">Deputation</a> <br /><a href="../../../C1757829362/index.html">General</a> <br /><a href="../../../C948663682/index.html">Serving</a> <br /><a href="../../../C1247697368/index.html">U2</a> <br /><a href="../../../C1433159266/index.html">University of Washington</a> <br />';
    document.write(categories); 
}

function getDayHorizontalCategories() {
    var horizontalCategories = '<a href="../../../C471277854/index.html">Deputation</a> &nbsp; &nbsp;<a href="../../../C1757829362/index.html">General</a> &nbsp; &nbsp;<a href="../../../C948663682/index.html">Serving</a> &nbsp; &nbsp;<a href="../../../C1247697368/index.html">U2</a> &nbsp; &nbsp;<a href="../../../C1433159266/index.html">University of Washington</a> &nbsp; &nbsp;';
    document.write(horizontalCategories);
}

function getUsername() {
    var username = 'Steven Loeppky';
    document.write(username);
}

function getFeedbackLink(entryTitle) {
    var encodedEmail = '&#115;&#116;&#101;&#118;&#101;&#110;&#064;&#108;&#111;&#101;&#112;&#112;&#107;&#121;&#046;&#099;&#111;&#109;';
    
    if(encodedEmail.length > 0) {
        document.write("<a href=\"mailto:" + encodedEmail + "?Subject=Re: " + entryTitle + "\"> Feedback </a> &nbsp;");
    } else {
        document.write("");
    }
}