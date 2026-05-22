// FULL UPDATED storage.js
// HYBRID STORAGE SYSTEM
// ✅ LOCAL STORAGE
// ✅ AWS READY
// ✅ SAFE JSON
// ✅ BROKEN DATA FIX
// ✅ AUTO ID FIX
// ✅ UPDATE SUPPORT
// ✅ DELETE SUPPORT
// ✅ SORTING SUPPORT
// ✅ S3 CSV SUPPORT
// ✅ OBJECT SAFE
// ✅ APPEND SAFE
// ✅ API ROUTE FIXED
// ✅ CORS SAFE

/* =========================
   AWS API URL
========================= */

const API_URL =
'https://af11rqdi0h.execute-api.eu-north-1.amazonaws.com/prod';

/* =========================
   SAFE PARSE
========================= */

function safeParse(data){

  try{

    return JSON.parse(data);

  }

  catch(error){

    console.log(
      'Storage parse error',
      error
    );

    return [];
  }
}

/* =========================
   GET STORAGE
========================= */

function getStorage(mode){

  const rawData =

    localStorage.getItem(mode);

  const parsed =

    safeParse(rawData || '[]');

  return parsed.filter(item=>{

    return (

      item &&

      typeof item === 'object'
    );
  });
}

/* =========================
   SAVE STORAGE
========================= */

function saveStorage(
  mode,
  data
){

  localStorage.setItem(

    mode,

    JSON.stringify(data)
  );
}

/* =========================
   CSV CONVERTER
========================= */

function convertToCSV(data){

  if(!data.length){

    return '';
  }

  const headers = [

    'id',
    'field1',
    'field2',
    'mood',
    'title',
    'note',
    'task',
    'hours',
    'focus',
    'sleepTime',
    'wakeTime',
    'quality',
    'foodName',
    'minutes',
    'protein',
    'carbs',
    'fat',
    'timestamp',
    'date'
  ];

  const rows = data.map(item=>{

    return headers.map(key=>{

      let value =
        item[key] || '';

      value =
        String(value)
        .replace(/,/g,' ')
        .replace(/\n/g,' ');

      return value;

    }).join(',');
  });

  return [

    headers.join(','),

    ...rows

  ].join('\n');
}

/* =========================
   AWS SYNC
========================= */

async function syncToAWS(
  mode,
  data
){

  try{

    const csv =
      convertToCSV(data);

    const response =
      await fetch(

        `${API_URL}/update`,

        {

          method:'POST',

          headers:{
            'Content-Type':
            'application/json'
          },

          body:JSON.stringify({

            mode,
            csv
          })
        }
      );

    const result =
      await response.text();

    console.log(
      'AWS RESPONSE:',
      result
    );
  }

  catch(error){

    console.log(
      'AWS Sync Error',
      error
    );
  }
}

/* =========================
   ADD ENTRY
========================= */

export async function addModuleEntry(
  mode,
  entry
){

  const data =
    getStorage(mode);

  if(!entry.id){

    entry.id = Date.now();
  }

  data.push(entry);

  saveStorage(
    mode,
    data
  );

  await syncToAWS(
    mode,
    data
  );

  return entry;
}

/* =========================
   GET DATA
========================= */

export async function getModuleData(
  mode
){

  const data =
    getStorage(mode);

  return data.sort((a,b)=>{

    return (
      (b.id || 0) -
      (a.id || 0)
    );
  });
}

/* =========================
   DELETE ENTRY
========================= */

export async function deleteModuleEntry(
  mode,
  id
){

  let data =
    getStorage(mode);

  data = data.filter(item=>{

    return (

      Number(item.id) !==
      Number(id)
    );
  });

  saveStorage(
    mode,
    data
  );

  await syncToAWS(
    mode,
    data
  );

  return true;
}

/* =========================
   UPDATE ENTRY
========================= */

export async function updateModuleEntry(
  mode,
  updatedEntry
){

  const data =
    getStorage(mode);

  const updatedData =

    data.map(item=>{

      if(

        Number(item.id) ===
        Number(updatedEntry.id)

      ){

        return {

          ...item,

          ...updatedEntry
        };
      }

      return item;
    });

  saveStorage(
    mode,
    updatedData
  );

  await syncToAWS(
    mode,
    updatedData
  );

  return true;
}

/* =========================
   CLEAR MODULE
========================= */

export async function clearModuleData(
  mode
){

  localStorage.removeItem(
    mode
  );

  await syncToAWS(
    mode,
    []
  );

  return true;
}

/* =========================
   EXPORT DATA
========================= */

export async function exportModuleData(
  mode
){

  return getStorage(mode);
}