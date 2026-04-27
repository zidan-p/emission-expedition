

export function getAccessToken(){
  const token = localStorage.getItem("jwtAccessToken");
  return token;
}
export function removeAccessToken(){
  localStorage.removeItem("jwtAccessToken");
}
export function setAccessToken(token: string){
  localStorage.setItem("jwtAccessToken", token);
}