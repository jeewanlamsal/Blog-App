import axios from 'axios';
const api=axios.create({
    baseURL: 'http://localhost:1000/api',
});
api.interceptors.request.use((config)=>{
    const token=localStorage.getItem('token');
    if(token){
        config.headers.Authorization=`Bearer ${token}`;
    }
    return config;
});
/*Interceptor = a function that runs before each request is sent.
localStorage.getItem('token') → grabs the JWT token you saved during login.
If a token exists, it sets:
Authorization: Bearer <token>
inside the request headers.
This way, your backend auth middleware will automatically get the JWT without you manually attaching it each time.*/
export default api;