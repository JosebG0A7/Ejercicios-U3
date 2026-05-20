const mongoose = require("mongoose");

mongoose.connect(
    "mongodb+srv://JoseBarrientos2007:TU_PASSWORD@cluster0.1hl23gz.mongodb.net/todoapp?appName=Cluster0"
)
.then(() => {

    console.log("MongoDB conectado");

})
.catch((error) => {

    console.log(error);

});

module.exports = mongoose;