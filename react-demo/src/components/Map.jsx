export function MapFunction(){

    let arr = [1,2,3,4];
    let newarr = arr.map((element,index) =>
         element*element
    )
    return (
        <h3>{newarr.toString()}</h3>
    );
}