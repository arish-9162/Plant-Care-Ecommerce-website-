const express = require('express');
const path = require('path'); 
const cookieParser = require('cookie-parser');
const jwt = require("jsonwebtoken");
const indexController = require('./controller/index.controller');
const app = express();
const fileUpload = require('express-fileupload');
const connection = require('./db/config'); 
const cors = require("cors")

const secret ="12345678abcd@#&";
app.set('view engine', 'ejs');
app.use(cors({
  origin: 'http://localhost:5000',
  credentials: true
}));
app.use(fileUpload());
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

function UserAuthorization(req, res, next) {
  const token = req.cookies.userToken; // ✅ cookie नाम छोटा करो

  if (!token) {
    return res.status(401).json({ error: true, message: 'Unauthorized - Token missing' });
  }

  try {
    const data = jwt.verify(token, secret);
    req.userData = data;
    next();
  } catch (error) {
    return res.status(401).json({ error: true, message: 'Unauthorized - Token invalid' });
  }
}
// Serve images publicly
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// Routes
app.get('/', indexController.renderHomePage);
app.get('/about', indexController.renderAboutPage);
app.get('/contact', indexController.renderContactPage);

// User  API
app.get ('/profile' , UserAuthorization, indexController.ReadProfileInfo);
app.get('/search-plants', indexController.searchPlants);
app.get("/fetch-plant/:id", indexController.getPlantById);
app.get('/search-indoor-plants', indexController.searchIndoorPlants);



app.put('/changePassword', UserAuthorization, indexController.ChangePasswordPutmethod);
app.put('/profile',UserAuthorization,indexController.UpdateProfile );
app.post('/cart/add', indexController.AddToCart);
app.get('/cart/all', indexController.GetCartItems);
app.delete('/cart/delete/:id', indexController.RemoveFromCart);
app.post('/place-order', indexController.PlaceOrder);
app.post('/signup', indexController.SignupPostmethod);
app.post('/login' , indexController.LoginPostmethod);
app.get('/fetch-indoor-plants' ,indexController.FetchIndoorPlants);
app.get('/fetch-all-plants', indexController.fetchAllPlants);
app.get("/orders/user/:user_id", indexController.GetUserOrders);

app.post('/orders/create', indexController.CreateOrder);


// Admin API
app.get('/fetch-all-users', UserAuthorization , indexController.FetchAllUsers);
app.post('/add-plant', indexController.AddNewPlants);

 








const port = 3000;
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
