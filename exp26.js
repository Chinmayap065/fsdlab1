const fs=require('fs');
const {MongoClient}=require("mongodb");
const data =JSON.parse(fs.readFileSync("employees.json","utf8"));
const client=new MongoClient("mongodb://127.0.0.1:27017");
async function run(){
    await client.connect();
    const col=client.db("companyDB").collection("employees");
    await col.insertMany(data);
    await col.updateOne(
        {empId:101},
        {$set:{designation:"Senior Developer"}}
    );
    const records=await col.find().toArray();
    fs.writeFileSync("updated_employees.json",
        JSON.stringify(records,null,2)
    );
    console.log("Export completed successfully")
    await client.close();
}
run();