const stock = [
    {
        name: "cement",
        currentStock: 30,
        reoderLevel: 50
    },
     {
        name: "iron bars",
        currentStock: 20,
        reoderLevel: 5
    },
     {
        name: "spades",
        currentStock: 20,
        reoderLevel: 5
    },
     {
        name: "hoes",
        currentStock: 10,
        reoderLevel: 20
    },
     {
        name: "pangas",
        currentStock: 5,
        reoderLevel: 10
    },
     {
        name: "picaxes",
        currentStock: 40,
        reoderLevel: 5
    }
];
const reoderList = [];
const listUpdate = (fromStatus, itemcount, availableStock, list) =>{

            for(let i = 0; i<availableStock.length; i++){
                 if(availableStock[i].currentStock < availableStock[i].reoderLevel){
                        list.push(availableStock[i].name);
                    }         
        }

return list;
}

const checkStatus = (availableStock, list) =>{
    let count = 0;
    let status = false;
    for(let i = 0; i < availableStock.length; i++){
        if(availableStock[i].currentStock < availableStock[i].reoderLevel){
            status = true;
            count++;
        }
        
    }
    console.log(`Number of items: ${count}`);
    return listUpdate(status, count, availableStock, list);
}

console.log(`${checkStatus(stock, reoderList)}`);
