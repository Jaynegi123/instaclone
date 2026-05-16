import app from './src/app.js'
import connectdb from './src/config/mongoconnect.js'


connectdb()

app.listen(3000, () => {
    console.log("server is running")
})