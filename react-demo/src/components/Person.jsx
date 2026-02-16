import { useEffect, useState, useRef } from "react";
import { MapFunction } from "./Map";

function Person(props) {
    //Use Ref is used to get previous stae of the obejct
    const prevCount = useRef();
    const [count, setCount] = useState(0);
    const { name, age } = props //destrcuting 
    //   const [i, setCount] = useState(runningOnce()); //Initializing each time
    const runningOnce = () => {
        console.log("Running only once");
        return 0;
    }
    const [j, setCountj] = useState(() => runningOnce()); //Lazy initlization

    const [obj, setObj] = useState({
        counter: 0,
        flag: false
    })
    const btnStyle = {
        width: "150px",
        height: "60px",
        color: "black",
        fontSize: "25px"
    }

    useEffect(() => {
        console.log("Effect called", +obj.counter);
        prevCount.current = obj.counter;

    }, [obj.counter])





    const clickmeFunction = (op) => {

        if (op == "+") {
            setObj({ ...obj, counter: obj.counter + 1 });
            console.log(j);
        }
        else {
            setObj({ ...obj, counter: obj.counter - 1 });
            console.log(j);
        }

    }
    return (
        <>
            <div>Name : {name}</div>
            <div>Age : {age}</div>
            <div>{obj.counter}</div>
            <div>{JSON.stringify(obj.flag)}</div>
            <button className="buttonIncrement" onClick={() => clickmeFunction("+")}>Increment</button>
            <button style={btnStyle} onClick={() => clickmeFunction("-")}>Decrement</button>
            <h1>{prevCount.current}</h1>
            <button className="buttonIncrement" onClick={() => setObj({ ...obj, flag: !obj.flag })}>ChangeFlag</button>
            <h1>Map Object</h1>
            <MapFunction/>
        </>
    );
}

export default Person;