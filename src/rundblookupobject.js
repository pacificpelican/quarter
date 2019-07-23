const loki = require("lokijs");
const convertObj = require("object-array-converter");
  //  this is not used, in favor of rundblookupApplicative
  export default function rundblookup(dbOBJ, db = 'accountsdb', tupleByLocator) {
    var apiDataDB = {};
 
    const AccountsDB = new loki("__dirname" + "/db/" + db + ".json", {
      env: 'BROWSER'
    });
    console.log(dbOBJ.toString());
    const theParam = dbOBJ.toString();
    //let newData = req.params.newdata;

    const that = this;
    let retArr = new Array();
    AccountsDB.loadDatabase({}, function() {
      let _collection = AccountsDB.getCollection(theParam);

      if (!_collection) {
        console.log("Collection %s does not exist. Creating ... 🎮", theParam);
        _collection = AccountsDB.addCollection(theParam);
      } else {
        console.log("collection " + theParam + " exists");
      }

      let retData = _collection.findObject({
        invoiceLocator: Number(tupleByLocator)
      });

      console.log(retData);

      apiDataDB = retData;

      let respObj = Object.assign({}, apiDataDB);
      let respArr = convertObj.toArray(respObj);
      
      retArr = respArr;
    });
    return retArr;
  }
