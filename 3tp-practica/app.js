import express from 'express';


//Crear una instancia de express

const app = express();

//Configurar el puerto en el que el servidor escuchará

const PORT = 3000;

//ruta básica

app.get('/', (req, res)=>{
    res.send('¡Hola, mundo!');
});

//Iniciar el servidor

app.listen(PORT,()=>
{
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

//ruta GET para el home

  //solicitud
  app.get('/',(req,res)=>{
    res.send('Pagina de inicio');
  });

  //ruta get para recibir datos simples
  //solicitud 
  app.get('/data', (req,res)=>
{
    res.send('datos recibidos');
});

//ruta get con parametros de ruta
//solicitud
app.get('/user/:id', (req,res)=>
{
    const userId = req.params.id;
    res.send(`Perfil del usuario con ID: ${userId}`)
    
})

//ruta get con parametro de consulta

app.get('/search', (req,res)=>
{
    const query = req.query.q;
    res.send(`Resultados de busqueda para: ${query}`);
});

    //ruta get con multiples parametros de consulta
    app.get('/filter', (req,res)=>
    {
        const {type, minPrice, maxprice} = req.query;
        res.send(`filtrar por tipo: ${type}, rango de precios: ${minPrice}- ${maxprice}`)
    });
