//How to create the date in javascript  (Japan time without am & pm)

let currentDate = new Date();

let object = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false, 
    timeZone: 'Asia/Tokyo' // Japan time zone
};


let format = new Intl.DateTimeFormat('en-JP', object);


let formatDate = format.format(currentDate);

console.log(`Current date and time in Japan: ${formatDate}`);
