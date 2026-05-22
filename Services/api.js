// FULL WORKING services/api.js
// FINAL FIXED VERSION

const API_URL =
'https://af11rqdi0h.execute-api.eu-north-1.amazonaws.com/prod';

/* =========================
   ADD DATA
========================= */

export async function addData(
  mode,
  data
){

  try{

    const response =

    await fetch(

      `${API_URL}/add`,

      {

        method:'POST',

        headers:{
          'Content-Type':
          'application/json'
        },

        body:JSON.stringify({

          mode,
          data
        })
      }
    );

    return await response.json();
  }

  catch(error){

    console.log(
      'ADD ERROR',
      error
    );

    return null;
  }
}

/* =========================
   GET ALL DATA
========================= */

export async function getAllData(mode){

  try{

    const response =

    await fetch(

      `${API_URL}/getAll?mode=${mode}`
    );

    const result =
      await response.json();

    return result.rows || [];
  }

  catch(error){

    console.log(
      'GET ERROR',
      error
    );

    return [];
  }
}

/* =========================
   DELETE DATA
========================= */

export async function deleteData(
  mode,
  id
){

  try{

    const response =

    await fetch(

      `${API_URL}/delete`,

      {

        method:'DELETE',

        headers:{
          'Content-Type':
          'application/json'
        },

        body:JSON.stringify({

          mode,
          id
        })
      }
    );

    return await response.json();
  }

  catch(error){

    console.log(
      'DELETE ERROR',
      error
    );

    return null;
  }
}

/* =========================
   UPDATE DATA
========================= */

export async function updateData(
  mode,
  updatedEntry
){

  try{

    const response =

    await fetch(

      `${API_URL}/update`,

      {

        method:'PUT',

        headers:{
          'Content-Type':
          'application/json'
        },

        body:JSON.stringify({

          mode,
          data:updatedEntry
        })
      }
    );

    return await response.json();
  }

  catch(error){

    console.log(
      'UPDATE ERROR',
      error
    );

    return null;
  }
}