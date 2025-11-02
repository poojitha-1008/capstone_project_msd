let express = require("express")
let app = express();
const port = process.env.PORT || 4000;
app.set("view engine","ejs");
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.listen(3030,()=>{
    console.log("server is working");
    
})

const mongoose = require('mongoose');

main().then(()=>{
    console.log("database has been connected");
    
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/shedb');

}
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true }
});
const User = mongoose.model("users", userSchema);
// let newuser = User.insertMany([{
// username:"latha",
// email: "p@gmail.com",
// password:"1234"
// },
// ]).then((res)=>{
//     console.log("data is stored",res)
// }).catch(()=>{
//     console.log("data is not stored");
// })
app.get('/',(req,res)=>{
    res.render("home")
})
app.get('/login',(req,res)=>{
    res.render("login")
})
app.get('/register',(req,res)=>{
    res.render("register.ejs");
})
app.get('/about',(req,res)=>{
    res.render('about')
})
app.get('/sos',(req,res)=>{
    res.render('sos')
})
app.get('/shelter',(req,res)=>{
    res.render("shelter")
})
app.get('/threat-alert',(req,res)=>{
    res.render("threat-alert")
})
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.render('login', { errorMessage: "Please enter both email and password" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.render('login', { errorMessage: "User not found. Please register." });
    }

    if (user.password !== password) {
      return res.render('login', { errorMessage: "Incorrect password. Try again." });
    }

    // Successful login → redirect to home
    res.redirect('/');

  } catch (err) {
    console.error("Error in login:", err);
    res.render('login', { errorMessage: "Error occurred during login. Try again later." });
  }
});

app.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).send("Please fill all fields");
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).send("User already exists. Please login.");
    }

    const newUser = new User({ username, email, password });
    await newUser.save();

    // Render login page with success message
    res.render('login', { successMessage: "Registration successful! Please login." });

  } catch (err) {
    console.error("Error in registration:", err);
    res.status(500).send("Error occurred during registration");
  }
});





