//CAllING DEPENDENCIES TO USE IN FILE
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
const app = express();
//MIDDLEWARE - TRACKS THE HTTP REQUESTS WITH MORGAN, METHOD-OVERRIDE ALLOWS YOU TO USE PUT AND DELETE REQUESTS
app.use(express.urlencoded({ extended: false })); // middleware that allows requests(POSTS) to be turned into javascript object so database can read the data, DOES NOT NEED INITALIZING
const methodOverride = require('method-override');
const morgan = require('morgan');


//INITIALIZE THE MIDDLEWARE
app.use(methodOverride("_method"));
app.use(morgan("dev"));

//IMPORT ENGINE MODEL TO USE IN OUR ROUTES
const v6Engine = require('./models/v6engine.js');
const v8Engine = require('./models/v8engine.js');
const Engine = require('./models/engineorders.js');

// const v6Specs = [
//   {name: '3.4L 5VZ-FE', HP: 190}
//   {name: '4.0L 1GR-FE', HP: 237}
//   {name: '3.4L 5VZ-FE SuperCharged', HP: 270}
// ]

// const v8Specs = [
//   {name: '4.0L 1UZ-FE', HP: 300}
//   {name: '4.7L 2UZ-FE', HP: 275}
//   {name: '5.7L 3UR-FE', HP: 381}
// ]




//CONNECTS TO DATABASE USING VARIABLE HOLDS THE LOGIN INFO TO CONNECT TO MONGODB DATABASE AND WILL OUTPUT A MESSAEGE SAYING THE DATABASE YOU ARE CONNECTED TO
mongoose.connect(process.env.MONGODB_URI);
// log connection status to terminal on start
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

//ALLOWS EXPRESS TO REFERENCE THE CSS STYLING FOLDER INSIDE PUBLIC FOLDER
app.use(express.static('public'));

//CONTROLLER
//ROUTES THAT WILL CONTROL THE LOGIC FLOW AND HOW TO HANDLE REQUESTS FOR THE MODEL/SCHEMA/TEMPLATES

app.get('/', async (req,res) => {
    res.render('automotive.ejs');
})

app.get('/createengine', async (req,res) => {
  res.render('admin/enginecreation.ejs');
});

app.get('/automotive/enginerequest', async (req,res) => {
  res.render('automotive/enginerequest.ejs');
});

app.get('/automotive/engineorders', async (req,res) => {
  const v6data = await v6Engine.find({});
  const v8data = await v8Engine.find({});
  const enginedata = await Engine.find({});
  res.render('automotive/engineorders.ejs', {
    v6: v6data,
    v8: v8data,
    order: enginedata,
  });
});

app.get('/automotive/v6engine', async (req,res) => {
  const v6data = await v6Engine.find({});
  res.render('automotive/v6engine.ejs', {
    v6: v6data,
  });
});

app.get('/automotive/v8engine', async (req,res) => {
  const v8data = await v8Engine.find({});
  res.render('automotive/v8engine.ejs', {
    v8: v8data,
  });
});


app.get("/automotive/engineorders/:id/edit", async (req, res) => {
  const foundEngine = await Engine.findById(req.params.id);
  res.render("automotive/engineorderedit.ejs", {
    engine: foundEngine,
  });
});

app.put("/automotive/engineorders/:id", async (req, res) => {

  if (req.body.v6 === "on") {
    req.body.v6 = true;
  } else {
    req.body.v6 = false;
  }

  if (req.body.v8 === "on") {
    req.body.v8 = true;
  } else {
    req.body.v8 = false;
  }

  if (req.body.needInstallation === "on") {
    req.body.needInstallation = true;
  } else {
    req.body.needInstallation = false;
  }

  if (req.body.needEngineSwap === "on") {
    req.body.needEngineSwap = true;
  } else {
    req.body.needEngineSwap = false;
  }

    await Engine.findByIdAndUpdate(req.params.id, req.body);

    res.redirect("/automotive/engineorders");
});

// app.get('/automotive/v6engine/:id', async (req,res) => {
//   res.render('automotive/v6engine.ejs', {
//     v6: v6Engine,
//   });
// });

// app.get('/automotive/v8engine/:id', async (req,res) => {
//   res.render('automotive/v8engine.ejs', {
//     v8: v8Engine,
//   });
// });

app.delete("/automotive/engineorders/:id", async (req, res) => {
  await Engine.findByIdAndDelete(req.params.id);
  res.redirect("/automotive/engineorders");
});



app.post('/engine/enginetype', async (req,res) => {
  if (req.body.v6 === "on") {
    req.body.v6 = true;
    await v6Engine.create(req.body)

    res.redirect("/automotive/v6engine")
  }
  if (req.body.v8 === "on") {
    req.body.v8 = true;
    await v8Engine.create(req.body)

    res.redirect("/automotive/v8engine")
  }
})

app.post('/automotive/order', async (req,res) => {
  if (req.body.v6 === "on") {
    req.body.v6 = true;
    req.body.needEngineSwap = true
    req.body.needInstallation = true
    await Engine.create(req.body)

    res.redirect("/automotive/engineorders")
  }
  if (req.body.v8 === "on") {
    req.body.v8 = true;
    req.body.needEngineSwap = true
    req.body.needInstallation = true
    await Engine.create(req.body)

    res.redirect("/automotive/engineorders")
  }
})

//TELLS THE APP WHICH PORT TO RUN ON TO RECEVICE REQUESTS AND DISPLAY RESPONSES CHANGES
app.listen(3000, () => {
  console.log('Listening on port 3000');
});
