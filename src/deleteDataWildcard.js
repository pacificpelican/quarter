const loki = require("lokijs");

export default function deleteDataWildcard(
  db,
  table,
  tuple,
  objval,
  objkey = "description",
  newVal = "__"
) { //  the last 3 parameters can be null
  console.log(db, tuple, table);
  
  const db2 = new loki("__dirname" + "/db/" + db + ".json", {
    env: 'BROWSER'
  });

  db2.loadDatabase({}, () => {
    let _collection = db2.getCollection(table);

    if (!_collection) {
      console.log(
        "Collection %s does not exist. Aborting attempt to edit ",
        table
      );
      throw new Error("ERROR: collection does not exist");
    } else {
      console.log(table + " collection exists");
    }
    console.log(_collection);
    console.log("tuple: " + tuple);

    _collection.findAndRemove({ locator: { $aeq: tuple } });
    db2.saveDatabase();

    console.log("record " + tuple + " removed (💣🤷)");
  });
}
