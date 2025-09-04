const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/datadb")
.then(async () => {
    const person = mongoose.model("person", { name: String, age: Number, city: String });

    // Insert docs
    await person.create([
        { name: "dhibya", age: 25, city: "coimbatore" },
        { name: "kabila", age: 19, city: "coimbatore" },
        { name: "rajamani", age: 28, city: "chennai" },
        { name: "kowsalya", age: 21, city: "chennai" },
        { name: "vasanthi", age: 76, city: "avinasi" },
        { name: "thangamani", age: 23, city: "seyur" },
        { name: "kalaiyarsan", age: 34, city: "erode" },
        { name: "sivakumar", age: 43, city: "mumbai" }
    ]);
    console.log("eight Students inserted successfully");

    const allstu = await person.find({$or: [{ city: "chennai" }, { age: { $lt: 21 } }] });
    console.log("All students in Chennai OR age < 21:", allstu);

    const allstud = await person.find({$and: [{ city: "coimbatore" }, { age: { $gte: 25 } }] });
    console.log("All students in Coimbatore age >= 25:", allstud);

    const sortid = await person.find({}, { _id: 1, age: 1 }).sort({ age: -1 });
    console.log("Students sorted by age (desc), ID+age:", sortid);

    const youngtwo = await person.find().sort({ age: 1 }).limit(2);
    console.log("Youngest two persons:", youngtwo);

    await person.updateMany({ city: "chennai" },{ city: "chennai (TamilNadu)" });
    console.log("Chennai changed to chennai (TamilNadu)");

    await person.updateMany({ city: "coimbatore" },{ $inc: { age: 2 } }   
     );
    console.log("All ages in Coimbatore increased by +2");

    await person.deleteMany({ age: { $gt: 34 } });
    console.log("Students with age > 34 deleted");

    const final = await person.find({}, { name: 1, city: 1, _id: 0 });
    console.log("Students (name & city only):", final);

    await mongoose.disconnect();
})
.catch(err => console.error(err));
