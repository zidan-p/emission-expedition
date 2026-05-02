import axios from "axios";

const requestor = axios.create({
  baseURL: import.meta.env.PROD ? "/api" : import.meta.env.VITE_API_HOST + "/api"
});

/** 
 * set axios bearer token  
 * */
export function setRequestToken(token : string){
  if(!token) throw new Error("token is required");
  requestor.defaults.headers.common["Authorization"] = `Bearer ${token}`
}


export function setAcceptLanguage(lang : "en" | "id"){
  requestor.defaults.headers.common["Accept-Language"] = lang;
}

/**
 * clear token,, solution from bug above
 * use it when your user logout
 */
export function clearReuestToken(){
  requestor.defaults.headers.common["Authorization"] = undefined
  requestor.interceptors.request.clear();
}


export function isRequestorHasToken(){
  return !!requestor.defaults.headers.common["Authorization"];
}

export {requestor}