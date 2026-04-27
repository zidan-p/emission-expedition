### List of stage task in case you want directly insert the document


client (password : "12345678")
```json
{
  "_id": {
    "$oid": "65ce1a1f594abb39a1f9978a"
  },
  "fullname": "zidan rahman putra",
  "email": "zidanputrarahman153@gmail.com",
  "phone_number": "081359137982",
  "institution": "private",
  "address": "malang",
  "password": "$2a$10$YgXxTB3wxGm/wM52FWRvGuQxzBqnTrX4EyzO4nuzJJ0IX6R.GKNqG",
  "role": "admin",
  "type": "basic",
  "extra": {
    "institution_type": "PT",
    "phone_country_code": "ID",
    "_id": {
      "$oid": "65ce1a1f594abb39a1f9978b"
    },
    "language": "id"
  },
  "confirm": true,
  "createdAt": {
    "$date": "2024-02-15T14:05:19.751Z"
  },
  "updatedAt": {
    "$date": "2024-03-20T08:50:35.294Z"
  },
  "__v": 0
}
```


admin (password: "admin")
```json
{
  "fullname": "AdminMongo FixRansomware dummy",
  "email": "admin@fixransomware.com",
  "username": "admin",
  "password": "$2a$10$vb4744fOh.kFX/fbQZJJCe60MQWcw6ySldODNGUrwRc/srGnSASw.",
  "role": "superadmin",
}
```

hancker note
```json
{
  "_id": {
    "$oid": "65fbab1025a148a3a1807e01"
  },
  "fileUrl": "uploads/decrypt_csv/hacker-note-1710992106929.txt-1710992144501.txt",
  "filename": "hacker-note-1710992106929.txt-1710992144501.txt",
  "createdAt": {
    "$date": "2024-03-21T03:35:44.564Z"
  },
  "updatedAt": {
    "$date": "2024-03-21T03:35:44.564Z"
  },
  "__v": 0
}
```

sample file
```json
{
  "_id": {
    "$oid": "65fbab1025a148a3a1807dff"
  },
  "fileUrl": "uploads/decrypt_csv/hacker-note-1710992114196.txt-1710992144503.txt",
  "filename": "hacker-note-1710992114196.txt-1710992144503.txt",
  "createdAt": {
    "$date": "2024-03-21T03:35:44.557Z"
  },
  "updatedAt": {
    "$date": "2024-03-21T03:35:44.557Z"
  },
  "__v": 0
}
```


#### task stage

init
```json
{
  "_id": {
    "$oid": "65fba994227b5c1ffccb85a9"
  },
  "sample_file": [],
  "hacker_note": [],
  "status": "Indexing with AI",
  "analyst_discount": "0",
  "decrypt_discount": "0",
  "percentage": "3",
  "virus_varian": "moor",
  "is_archived": false,
  "user_id": {
    "$oid": "65ce1a1f594abb39a1f9978a"
  },
  "createdAt": {
    "$date": "2024-03-21T03:29:24.938Z"
  },
  "updatedAt": {
    "$date": "2024-03-21T03:29:24.938Z"
  },
  "__v": 0
}

```

upload sample and hancker note file
```json
{
  "_id": {
    "$oid": "65fba994227b5c1ffccb85a9"
  },
  "sample_file": [
    {
      "$oid": "65fbab1025a148a3a1807dff"
    }
  ],
  "hacker_note": [
    {
      "$oid": "65fbab1025a148a3a1807e01"
    }
  ],
  "status": "Static Analysis Sample",
  "analyst_discount": "0",
  "decrypt_discount": "0",
  "percentage": "9",
  "virus_varian": "moor",
  "is_archived": false,
  "user_id": {
    "$oid": "65ce1a1f594abb39a1f9978a"
  },
  "createdAt": {
    "$date": "2024-03-21T03:29:24.938Z"
  },
  "updatedAt": {
    "$date": "2024-03-21T03:35:44.570Z"
  },
  "__v": 1,
  "extra": {
    "_id": {
      "$oid": "65fbab1025a148a3a1807e03"
    },
    "affected_device": 1,
    "attacked_device": {
      "_id": {
        "$oid": "65fbab1025a148a3a1807e04"
      },
      "device_type": "OTHER",
      "value": "terkena karena mendownload torrent"
    },
    "data_estimation": 21,
    "topology": "topology-1710992144504.png"
  }
}

```


init analyst payment
```json
{
  "_id": {
    "$oid": "65fba994227b5c1ffccb85a9"
  },
  "sample_file": [
    {
      "$oid": "65fbab1025a148a3a1807dff"
    }
  ],
  "hacker_note": [
    {
      "$oid": "65fbab1025a148a3a1807e01"
    }
  ],
  "status": "Static Analysis Sample",
  "analyst_discount": "10",
  "decrypt_discount": "0",
  "percentage": "20",
  "virus_varian": "moor",
  "is_archived": false,
  "user_id": {
    "$oid": "65ce1a1f594abb39a1f9978a"
  },
  "createdAt": {
    "$date": "2024-03-21T03:29:24.938Z"
  },
  "updatedAt": {
    "$date": "2024-03-21T03:41:56.546Z"
  },
  "__v": 1,
  "extra": {
    "_id": {
      "$oid": "65fbab1025a148a3a1807e03"
    },
    "affected_device": 1,
    "attacked_device": {
      "_id": {
        "$oid": "65fbab1025a148a3a1807e04"
      },
      "device_type": "OTHER",
      "value": "terkena karena mendownload torrent"
    },
    "data_estimation": 21,
    "topology": "topology-1710992144504.png"
  },
  "analyst_nominal": "100000",
  "analyst_payment_deadline": {
    "$date": "2024-03-22T03:41:56.484Z"
  },
  "currency": "IDR",
  "download_analysis": "github.com/zidan-p/123",
  "jobs": {
    "post_analyst_payment_init_notification": {
      "$oid": "65fbac84014310f7e54025bc"
    }
  }
}
```

action analyst payment
```json
{
  "_id": {
    "$oid": "65fba994227b5c1ffccb85a9"
  },
  "sample_file": [
    {
      "$oid": "65fbab1025a148a3a1807dff"
    }
  ],
  "hacker_note": [
    {
      "$oid": "65fbab1025a148a3a1807e01"
    }
  ],
  "status": "Static Analysis Payment",
  "analyst_discount": "10",
  "decrypt_discount": "0",
  "percentage": "20",
  "virus_varian": "moor",
  "is_archived": false,
  "user_id": {
    "$oid": "65ce1a1f594abb39a1f9978a"
  },
  "createdAt": {
    "$date": "2024-03-21T03:29:24.938Z"
  },
  "updatedAt": {
    "$date": "2024-03-21T04:12:02.115Z"
  },
  "__v": 1,
  "extra": {
    "_id": {
      "$oid": "65fbab1025a148a3a1807e03"
    },
    "affected_device": 1,
    "attacked_device": {
      "_id": {
        "$oid": "65fbab1025a148a3a1807e04"
      },
      "device_type": "OTHER",
      "value": "terkena karena mendownload torrent"
    },
    "data_estimation": 21,
    "topology": "topology-1710992144504.png"
  },
  "analyst_nominal": "100000",
  "analyst_payment_deadline": {
    "$date": "2024-03-22T03:41:56.484Z"
  },
  "currency": "IDR",
  "download_analysis": "github.com/zidan-p/123",
  "jobs": {
    "post_analyst_payment_init_notification": {
      "$oid": "65fbac84014310f7e54025bc"
    },
    "_id": {
      "$oid": "65fbb392970f42448651193d"
    }
  },
  "analyst_payment_method": "PAYPAL",
  "analyst_proof": "analyst_proofNaN1710994322004",
  "analyst_status": "Pending"
}
```


confirm payment analsyt
```json
{
  "_id": {
    "$oid": "65fba994227b5c1ffccb85a9"
  },
  "sample_file": [
    {
      "$oid": "65fbab1025a148a3a1807dff"
    }
  ],
  "hacker_note": [
    {
      "$oid": "65fbab1025a148a3a1807e01"
    }
  ],
  "status": "Decryption Payment",
  "analyst_discount": "10",
  "decrypt_discount": "0",
  "percentage": "22",
  "virus_varian": "moor",
  "is_archived": false,
  "user_id": {
    "$oid": "65ce1a1f594abb39a1f9978a"
  },
  "createdAt": {
    "$date": "2024-03-21T03:29:24.938Z"
  },
  "updatedAt": {
    "$date": "2024-03-21T04:16:45.541Z"
  },
  "__v": 1,
  "extra": {
    "_id": {
      "$oid": "65fbab1025a148a3a1807e03"
    },
    "affected_device": 1,
    "attacked_device": {
      "_id": {
        "$oid": "65fbab1025a148a3a1807e04"
      },
      "device_type": "OTHER",
      "value": "terkena karena mendownload torrent"
    },
    "data_estimation": 21,
    "topology": "topology-1710992144504.png"
  },
  "analyst_nominal": "100000",
  "analyst_payment_deadline": {
    "$date": "2024-03-22T03:41:56.484Z"
  },
  "currency": "IDR",
  "download_analysis": "github.com/zidan-p/123",
  "jobs": {
    "post_analyst_payment_init_notification": {
      "$oid": "65fbac84014310f7e54025bc"
    },
    "_id": {
      "$oid": "65fbb392970f42448651193d"
    }
  },
  "analyst_payment_method": "PAYPAL",
  "analyst_proof": "analyst_proofNaN1710994322004",
  "analyst_status": "Success"
}
```


init decrypt payment
```json
{
  "_id": {
    "$oid": "65fba994227b5c1ffccb85a9"
  },
  "sample_file": [
    {
      "$oid": "65fbab1025a148a3a1807dff"
    }
  ],
  "hacker_note": [
    {
      "$oid": "65fbab1025a148a3a1807e01"
    }
  ],
  "status": "Decryption Payment",
  "analyst_discount": "10",
  "decrypt_discount": "10",
  "percentage": "23",
  "virus_varian": "moor",
  "is_archived": false,
  "user_id": {
    "$oid": "65ce1a1f594abb39a1f9978a"
  },
  "createdAt": {
    "$date": "2024-03-21T03:29:24.938Z"
  },
  "updatedAt": {
    "$date": "2024-03-21T04:21:08.140Z"
  },
  "__v": 1,
  "extra": {
    "_id": {
      "$oid": "65fbab1025a148a3a1807e03"
    },
    "affected_device": 1,
    "attacked_device": {
      "_id": {
        "$oid": "65fbab1025a148a3a1807e04"
      },
      "device_type": "OTHER",
      "value": "terkena karena mendownload torrent"
    },
    "data_estimation": 21,
    "topology": "topology-1710992144504.png"
  },
  "analyst_nominal": "100000",
  "analyst_payment_deadline": {
    "$date": "2024-03-22T03:41:56.484Z"
  },
  "currency": "IDR",
  "download_analysis": "github.com/zidan-p/123",
  "jobs": {
    "post_analyst_payment_init_notification": {
      "$oid": "65fbac84014310f7e54025bc"
    },
    "_id": {
      "$oid": "65fbb392970f42448651193d"
    }
  },
  "analyst_payment_method": "PAYPAL",
  "analyst_proof": "analyst_proofNaN1710994322004",
  "analyst_status": "Success",
  "decrypt_currency": "IDR",
  "decrypt_nominal": "100000",
  "decrypt_payment_deadline": {
    "$date": "2024-03-22T04:21:08.137Z"
  }
}
```


decrypt payment action
```json
{
  "_id": {
    "$oid": "65fba994227b5c1ffccb85a9"
  },
  "sample_file": [
    {
      "$oid": "65fbab1025a148a3a1807dff"
    }
  ],
  "hacker_note": [
    {
      "$oid": "65fbab1025a148a3a1807e01"
    }
  ],
  "status": "Decryption Payment",
  "analyst_discount": "10",
  "decrypt_discount": "10",
  "percentage": "23",
  "virus_varian": "moor",
  "is_archived": false,
  "user_id": {
    "$oid": "65ce1a1f594abb39a1f9978a"
  },
  "createdAt": {
    "$date": "2024-03-21T03:29:24.938Z"
  },
  "updatedAt": {
    "$date": "2024-03-21T04:24:17.649Z"
  },
  "__v": 1,
  "extra": {
    "_id": {
      "$oid": "65fbab1025a148a3a1807e03"
    },
    "affected_device": 1,
    "attacked_device": {
      "_id": {
        "$oid": "65fbab1025a148a3a1807e04"
      },
      "device_type": "OTHER",
      "value": "terkena karena mendownload torrent"
    },
    "data_estimation": 21,
    "topology": "topology-1710992144504.png"
  },
  "analyst_nominal": "100000",
  "analyst_payment_deadline": {
    "$date": "2024-03-22T03:41:56.484Z"
  },
  "currency": "IDR",
  "download_analysis": "github.com/zidan-p/123",
  "jobs": {
    "post_analyst_payment_init_notification": {
      "$oid": "65fbac84014310f7e54025bc"
    },
    "_id": {
      "$oid": "65fbb392970f42448651193d"
    }
  },
  "analyst_payment_method": "PAYPAL",
  "analyst_proof": "analyst_proofNaN1710994322004",
  "analyst_status": "Success",
  "decrypt_currency": "IDR",
  "decrypt_nominal": "100000",
  "decrypt_payment_deadline": {
    "$date": "2024-03-22T04:21:08.137Z"
  },
  "decrypt_payment_method": "PAYPAL",
  "decrypt_payment_status": "Pending",
  "decrypt_proof": "Screenshot from 2024-03-20 21-21-32.png-1710995057547.png"
}
```


decrypt payment confirm
```json
{
  "_id": {
    "$oid": "65fba994227b5c1ffccb85a9"
  },
  "sample_file": [
    {
      "$oid": "65fbab1025a148a3a1807dff"
    }
  ],
  "hacker_note": [
    {
      "$oid": "65fbab1025a148a3a1807e01"
    }
  ],
  "status": "Decryption Payment",
  "analyst_discount": "10",
  "decrypt_discount": "10",
  "percentage": "25",
  "virus_varian": "moor",
  "is_archived": false,
  "user_id": {
    "$oid": "65ce1a1f594abb39a1f9978a"
  },
  "createdAt": {
    "$date": "2024-03-21T03:29:24.938Z"
  },
  "updatedAt": {
    "$date": "2024-03-21T04:25:51.278Z"
  },
  "__v": 1,
  "extra": {
    "_id": {
      "$oid": "65fbab1025a148a3a1807e03"
    },
    "affected_device": 1,
    "attacked_device": {
      "_id": {
        "$oid": "65fbab1025a148a3a1807e04"
      },
      "device_type": "OTHER",
      "value": "terkena karena mendownload torrent"
    },
    "data_estimation": 21,
    "topology": "topology-1710992144504.png"
  },
  "analyst_nominal": "100000",
  "analyst_payment_deadline": {
    "$date": "2024-03-22T03:41:56.484Z"
  },
  "currency": "IDR",
  "download_analysis": "github.com/zidan-p/123",
  "analyst_payment_method": "PAYPAL",
  "analyst_proof": "analyst_proofNaN1710994322004",
  "analyst_status": "Success",
  "decrypt_currency": "IDR",
  "decrypt_nominal": "100000",
  "decrypt_payment_deadline": {
    "$date": "2024-03-22T04:21:08.137Z"
  },
  "decrypt_payment_method": "PAYPAL",
  "decrypt_payment_status": "Success",
  "decrypt_proof": "Screenshot from 2024-03-20 21-21-32.png-1710995057547.png"
}
```


```json

```