




export function formatIDR(value: number | string) {
  return Intl.NumberFormat('id-ID',{style: 'currency',currency:'IDR'}).format(Number(value))
}

export function formatUSD(value: number | string) {
  return Intl.NumberFormat('en-US',{style: 'currency',currency:'USD'}).format(Number(value))  
}


const MonthList = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
]

export function formatDateToMonthBased(date: string){
  let year = date.split("-")[0];

  // month start from 1 in database
  let month = MonthList[parseInt(date.split("-")[1]) - 1];
  return year + " - " + month
}

export function formatDateToIDN(date: string | Date){
  return new Date(date).toLocaleDateString('id-ID', {
    timeZone: 'Asia/Jakarta',
    // weekday: "long", 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: "2-digit"
  })
}



export function generateRandomString(){
  
}