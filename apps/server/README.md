## Admin Fixransomware

project admin dan server untuk fixransomware. dibuat mendekati dengan implementasi DDD. 



```js
/* admin document, password : admin, use it to insert in the mongodb */
{
  "fullname": "Admin FixRansomware dummy",
  "email": "admin@fixransomware.com",
  "username": "admin",
  "password": "$2a$10$vb4744fOh.kFX/fbQZJJCe60MQWcw6ySldODNGUrwRc/srGnSASw.",
  "role": "superadmin",
  "createdAt": {
    "$date": "2024-04-12T06:50:21.285Z"
  },
  "updatedAt": {
    "$date": "2024-04-12T06:50:21.285Z"
  }
}

// sample client
{
  "_id": {
    "$oid": "666a93e8ef864f68f2faacb0"
  },
  "fullname": "PT BANDANG REZEKI LESTARI",
  "institution": "PT BANDANG REZEKI LESTARI",
  "address" : " HC32+G6W, Sri Meranti, Kec. Rumbai, Kota Pekanbaru, Riau 28291",
  ""
}

{
  "_id": {
    "$oid": "6659968963c53a57cd7144dd"
  },
  "fullname": "bintang ilham",
  "email": "waterisop153@gmail.com",
  "phone_number": "081359137982",
  "institution": "freelance",
  "address": "malang, banyuwangi",
  "password": "$2a$10$5DNLmJRzOhBf7YV.oH9dPO1xg2BhhCDiSqrUQRIvD8LgJ.5VqVbxW",
  "role": "user",
  "type": "basic",
  "extra": {
    "institution_type": "lainya",
    "phone_country_code": "ID",
    "language": "id",
    "_id": {
      "$oid": "66695de5591578f08289dfa9"
    }
  },
  "confirm": true,
  "address_detail": {
    "city": "Kab. Banyuwangi",
    "province": "Jawa Timur",
    "_id": {
      "$oid": "6659962f78008fa6bd6c456e"
    }
  },
  "createdAt": {
    "$date": "2024-05-31T09:19:43.013Z"
  },
  "updatedAt": {
    "$date": "2024-06-12T08:35:49.843Z"
  },
  "__v": 0,
  "product_data": {
    "product": "Recovery",
    "product_type": "subscription"
  }
}
```



### useful bash command
rename extension
`for f in **/*.ts; do mv -- "$f" "${f%.ts}.subscriber.ts"; done`


### Some solution
https://stackoverflow.com/questions/63744824/getting-express-default-is-not-a-function-error-when-i-run-node-server-in-a-co