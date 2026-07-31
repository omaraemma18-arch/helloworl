app.get('/', (req, res) => { // new
  res.send('Homepage! Hello world.');
});


//routes
app.get('/about', (req, res) => { // new
  res.send('About page. Nice.');
});