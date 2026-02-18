let tableContainer = document.getElementById("container");
let rowsNum = document.getElementById("rows").value;
let columnsNum = document.getElementById("columns").value;
let isCollapsed = document.getElementById("collapse").value;
let borderWidh = document.getElementById("borderWidth").value;

function RefreshPX(){
    let textLabel = document.getElementById("px");
    textLabel.innerText = borderWidh + " px";
}

function AddTable(){
    let newTableElemment = document.createElement("table");
    newTableElemment.style.width = borderWidh;
    if (isCollapsed) {
        newTableElemment.style.borderCollapse = "collapsed";
    }
    tableContainer.append(newTableElemment);
}