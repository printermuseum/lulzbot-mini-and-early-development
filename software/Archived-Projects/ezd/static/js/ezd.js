var pollFrequency = 1000; // in milliseconds

var printerInfo = false; // /api/printer

function coolPrinter() {
  jog(0,0,100);
  setBedTemp(0);
  setNozzleTemp(0); 
}

function setBedTemp(temp) {
    $.ajax({
      async: false,
      cache: false,
      url: "http://" + $(location).attr('hostname') + ":8080/api/printer/bed",
      data: '{"command" : "target",'+
            '"target" : ' + temp + '}',
      type: "POST",
      dataType: "json",
      contentType: "application/json",
      headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D',
                 'Content-type' : 'application/json' },
  //    success: function(data, textStatus, xhr) {},
  //    error: function(jqXHR, textStatus, errorThrown){},
      complete: function(hxr, textStatus){
        console.log('setbed '+hxr.status);
      }
    });
}

function setNozzleTemp(temp) {
    $.ajax({
      async: false,
      cache: false,
      url: "http://" + $(location).attr('hostname') + ":8080/api/printer/tool",
      data: '{"command" : "target",'+
            '"targets" : { "tool0": ' + temp + '}}',
      type: "POST",
      dataType: "json",
      contentType: "application/json",
      headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D',
                 'Content-type' : 'application/json' },
  //    success: function(data, textStatus, xhr) {},
  //    error: function(jqXHR, textStatus, errorThrown){},
      complete: function(hxr, textStatus){
        console.log('setnoz '+hxr.status);
      }
    });
}


function getCoolingStatus() {
  $.ajax({
    cache: false,
    url: "http://" + $(location).attr('hostname') + ":8080/api/printer",
    type: "GET",
    dataType: "json",
    headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D' },
    success: function(json) {
      $('.coolingstatus').text(JSON.stringify(json,null,2));
      if(json.temperature.bed.actual < 50 && 
         json.temperature.tool0.actual < 50) {
        window.location.href = '/removeprint';
      }
    },
    error: function(jqXHR, textStatus, errorThrown){ }
  });
}


function octoHome(listOfAxes) {
  var data  = '{ "command" : "home", ';
  data += '  "axes"    : '+listOfAxes+' }';

  console.log(data);

  var success=false;
  $.ajax({
    async: false,
    cache: false,
    url: "http://" + $(location).attr('hostname') + ":8080/api/printer/printhead",
    data: data,
    type: "POST",
    dataType: "json",
    contentType: "application/json",
    headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D',
               'Content-type' : 'application/json' },
//    success: function(data, textStatus, xhr) {},
//    error: function(jqXHR, textStatus, errorThrown){},
    complete: function(hxr, textStatus){
      console.log('home '+hxr.status);
    }
  });

}

function jog(x, y, z) {
    $.ajax({
      async: false,
      cache: false,
      url: "http://" + $(location).attr('hostname') + ":8080/api/printer/printhead",
      data: '{"command" : "jog",'+
            '"x" : ' + x + ',' +
            '"y" : ' + y + ',' +
            '"z" : ' + z + '}',
      type: "POST",
      dataType: "json",
      contentType: "application/json",
      headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D',
                 'Content-type' : 'application/json' },
  //    success: function(data, textStatus, xhr) {},
  //    error: function(jqXHR, textStatus, errorThrown){},
      complete: function(hxr, textStatus){
        console.log('jog '+hxr.status);
      }
    });
}

function startPrint(filename) {
  $.ajax({
    cache: false,
    url: "http://" + $(location).attr('hostname') + ":8080/api/files/local/"+filename,
    data: '{"command" : "select", "print" : true }',
    type: "POST",
    dataType: "json",
    contentType: "application/json",
    headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D',
               'Content-type' : 'application/json' },
//    success: function(data, textStatus, xhr) {},
//    error: function(jqXHR, textStatus, errorThrown){},
//    complete: function(){}
  });
}

function pausePrint() {
  $.ajax({
    cache: false,
    url: "http://" + $(location).attr('hostname') + ":8080/api/job",
    data: '{ "command" : "pause" }',
    type: "POST",
    contentType: "application/json",
    dataType: "json",
    headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D' },
    success: function(data, textStatus, xhr) {
    },
    error: function(jqXHR, textStatus, errorThrown){},
    complete: function(){}
  });


}

function cancelPrint() {
  $.ajax({
    cache: false,
    url: "http://" + $(location).attr('hostname') + ":8080/api/job",
    data: '{ "command" : "cancel" }',
    type: "POST",
    dataType: "json",
    contentType: "application/json",
    headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D' },
    success: function(data, textStatus, xhr) {
      console.log('cancel success');
      jog(0,0,10);
      window.location.href = '/cooling';
    },
    error: function(jqXHR, textStatus, errorThrown){},
    complete: function(){}
  });


}

function getJobStatus() {
  $.ajax({
    cache: false,
    url: "http://" + $(location).attr('hostname') + ":8080/api/job",
    type: "GET",
    dataType: "json",
    headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D' },
    success: function(json) {
      var percent = Math.round(json.progress.completion) + '% complete';

      $('#percent').text(percent);
      $('.jobstatus').text(JSON.stringify(json, null, 2));
      if(json.state != "Printing" && json.progress.completion == 100){
        console.log('do cooling');
        window.location.href = '/cooling';
      }
    },
    error: function(jqXHR, textStatus, errorThrown){},
    complete: function(){}
  });

}

// Get File Info
function getFileInfo(filename) {
  $.ajax({
    cache: false,
    url: "http://" + $(location).attr('hostname') + ":8080/api/files/local/" + filename,
    type: "GET",
    dataType: "json",
    headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D' },
    success: function(json) {
      $('.fileinfo').text(JSON.stringify(json, null, 2));
    },
    error: function(jqXHR, textStatus, errorThrown){},
    complete: function(){}
  });
}

// Poll printer status
function getPrinterInfo() {
  $.ajax({
    cache: false,
    url: "http://" + $(location).attr('hostname') + ":8080/api/printer",
    //data: { 'a' : '10' },
    type: "GET",
    dataType: "json",
    headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D' },
    success: function(json) {
      printerInfo = json;
    },
    error: function(jqXHR, textStatus, errorThrown){
      if(jqXHR.status == 409) {
        //$('.octostatus').text("Printer is not operational.");
        printerInfo.state.text = "Printer is not operational.";
      }
    },
    complete: function(){}
  });
}

// Poll nozzle temp
function getNozzleTemp() {
  $.ajax({
    cache: false,
    url: "http://" + $(location).attr('hostname') + ":8080/api/printer/tool",
    //data: { 'a' : '10' },
    type: "GET",
    dataType: "json",
    headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D' },
    success: function(json) {
      $('.noztemp').text(json.tool0.actual);
    },
    error: function(jqXHR, textStatus, errorThrown){},
    complete: function(){}
  });
}

// Poll bed temp
function getBedTemp() {
  $.ajax({
    cache: false,
    url: "http://" + $(location).attr('hostname') + ":8080/api/printer",
    //data: { 'a' : '10' },
    type: "GET",
    dataType: "json",
    headers: { 'X-Api-Key' : '19A7C56E31B74257955E49E5561D019D' },
    success: function(json) {
      $('.bedtemp').text(json.temperature.bed.actual);
    },
    error: function(jqXHR, textStatus, errorThrown){},
    complete: function(){}
  });
}

function getPrinterState() {
  if(printerInfo) {
    return printerInfo.state.text; 
  }
}
