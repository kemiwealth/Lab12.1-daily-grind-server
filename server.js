const express = require("express");
const path = require('path')

const app = express();

const PORT = 8000;

app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
    
})
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'))

})

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});