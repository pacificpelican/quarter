const loki = require("lokijs");

export default function postDataWildcard(
  db,
  table,
  tuple,
  objval,
  objkey = "description",
  newVal = "__"
) {

  console.log(db, tuple, table);
  console.log("collection to update: " + table);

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

    let objkeyString = objkey.toString();
    let objvalString = objval.toString();

    console.log(`${objkeyString}`);
    console.log(`${objvalString}`);

    let record;

    console.log("tuple: " + tuple);

    record = _collection.findObject({
      locator: { $aeq: tuple },
      [objkeyString]: { $contains: objvalString }
    });

    console.log(record);
    console.log(tuple);

    if ((typeof record === 'undefined') || (record === null)) {
      console.log('attempting to match based on locator only')
      record = _collection.findObject({'locator':tuple.toString()});
    }

    console.log(record);

    if (record === null) {
      console.log('attempting to match based on prop/val only')
      record = _collection.findObject({
        [objkeyString]: { $contains: objvalString }
      });
    }

    console.log(record);
    console.log(newVal);

    if (
      typeof record[`${objkeyString}`] !== "undefined" &&
      record[`${objkeyString}`] !== null
    ) {
      console.log("0 levels deep in object; key: " + objkeyString);
      record[`${objkeyString}`] = newVal;
    } else {
      console.log("going 1 level deep in object");
      console.log(record);

      Object.keys(record).forEach(function(item) {
        console.log(item); // key
        console.log(record[item]); // value

        if (
          typeof record[item][`${objkeyString}`] !== "undefined" &&
          record[item][`${objkeyString}`] !== null
        ) {
          console.log(
            "1 levels deep in object; " + record[item][`${objkeyString}`]
          );
          record[item][`${objkeyString}`] = newVal;
        } else {
          console.log("going 2 levels deep in object");
          console.log(record[item]);

          Object.keys(record[item]).forEach(function(item2) {
            console.log(item2); // key
            console.log(record[item][item2]); // value

            if (
              typeof record[item][item2][`${objkeyString}`] !== "undefined" &&
              record[item][item2][`${objkeyString}`] !== null
            ) {
              console.log(
                "2 levels deep in object;" +
                  record[item][item2][`${objkeyString}`]
              );
              record[item][item2][`${objkeyString}`] = newVal;
            } else {
              console.log("going 3 levels deep in object");
              console.log(record[item][item2]);

              Object.keys(record[item][item2]).forEach(function(item3) {
                console.log(item3); // key
                console.log(record[item][item2][item3]); // value

                if (
                  typeof record[item][item2][item3][`${objkeyString}`] !==
                    "undefined" &&
                  record[item][item2][item3][`${objkeyString}`] !== null
                ) {
                  console.log(
                    "3 levels deep in object;" +
                      record[item][item2][item3][`${objkeyString}`]
                  );
                  record[item][item2][item3][`${objkeyString}`] = newVal;
                } else {
                  console.log("object may require greater than 3 depth");
                }
              });
            }
          });
        }
      });
    }
    _collection.update(record);

    db2.saveDatabase();
  });
}
