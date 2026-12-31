// Google Apps Script: Extensions > Apps Script in a new Google Sheet. Deploy > Web app > Anyone.
// Sheet columns: Timestamp | Name | Message | Show   (Show = SHOW / HIDE)
function doPost(e){
  var sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Wishes')||SpreadsheetApp.getActiveSpreadsheet().insertSheet('Wishes');
  if(sh.getLastRow()===0){sh.appendRow(['Timestamp','Name','Message','Show']);sh.getRange('D2:D1000').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['SHOW','HIDE'],true).build());}
  var d=JSON.parse(e.postData.contents);
  sh.appendRow([new Date(),String(d.name||'').slice(0,60),String(d.message||'').slice(0,600),'SHOW']);
  return ContentService.createTextOutput('ok');
}
function doGet(){
  var sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Wishes');var out=[];
  if(sh){sh.getDataRange().getValues().slice(1).forEach(function(r){if(String(r[3]).toUpperCase()!=='HIDE'&&r[2])out.push({name:r[1],message:r[2]});});}
  return ContentService.createTextOutput(JSON.stringify(out.reverse())).setMimeType(ContentService.MimeType.JSON);
}
